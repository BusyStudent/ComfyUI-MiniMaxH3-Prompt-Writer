from __future__ import annotations

import threading
import time

from .contract import ModelError


class RouterLifecycle:
    """Track explicitly selected llama.cpp router and Strata models."""

    def __init__(self, request):
        self.request = request
        self.models = {}
        self.lock = threading.RLock()
        self._snapshot = {}
        self._refreshing = False
        self._revision = 0
        self._owned = set()
        self._transitions = {}
        self._pending_strata_loads = set()

    def entries(self, endpoint):
        data = self.request(endpoint, "GET", "/models", timeout=3).get("data")
        if not isinstance(data, list) or not data or not all(
            isinstance(item, dict) and isinstance(item.get("id"), str)
            and isinstance(item.get("status"), dict)
            and item["status"].get("value") in {"loaded", "unloaded", "loading", "sleeping", "downloading", "downloaded"}
            for item in data
        ):
            raise ModelError("EXTERNAL_ROUTER_UNAVAILABLE", "The server does not report router lifecycle states.")
        return data

    def strata_status(self, endpoint):
        status = self.request(endpoint, "GET", "/v1/status", timeout=3)
        if (status.get("service") != "strata" or not isinstance(status.get("loaded"), bool)
                or not isinstance(status.get("model"), str) or not status["model"].strip()):
            raise ModelError("EXTERNAL_SERVER_INVALID_RESPONSE", "Strata did not report its model and loaded state.")
        return status

    @staticmethod
    def _strata_state(status):
        if status["loaded"]:
            return "loaded"
        activity = status.get("activity")
        if isinstance(activity, dict) and activity.get("in_flight"):
            return "loading"
        return "unloaded"

    def register(self, model):
        if model.get("lifecycle_supported"):
            with self.lock:
                self.models[model["id"]] = dict(model)

    def target(self, model_id):
        with self.lock:
            model = self.models.get(model_id)
        if not model:
            raise ModelError("EXTERNAL_LIFECYCLE_UNAVAILABLE", "Connect a Strata instance or select a llama.cpp router model before managing its lifecycle.")
        return model

    def state(self, model):
        matches = [item for item in self.entries(model["endpoint"]) if item["id"] == model["remote_model"]]
        if len(matches) != 1:
            raise ModelError("EXTERNAL_MODEL_NOT_FOUND", "The selected router model is missing or ambiguous.")
        return matches[0]["status"]

    def owns(self, model_id):
        with self.lock:
            return model_id in self._owned

    def transition(self, model_id, loaded, cancelled=lambda: False, timeout=None):
        model = self.target(model_id)
        with self.lock:
            self._transitions[model_id] = "loading" if loaded else "unloading"
        try:
            if model.get("server_kind") == "strata":
                return self._transition_strata(model, loaded, cancelled, 180 if timeout is None else timeout)
            return self._transition(model, loaded, cancelled, 120 if timeout is None else timeout)
        finally:
            with self.lock:
                self._transitions.pop(model_id, None)

    def _transition(self, model, loaded, cancelled, timeout):
        desired = "loaded" if loaded else "unloaded"
        with self.lock:
            self._revision += 1
            self._snapshot.pop(model["endpoint"], None)
        current = self.state(model)
        if current["value"] == desired:
            self._confirmed(model, desired, loaded)
            return
        if loaded and cancelled():
            raise ModelError("GENERATION_CANCELLED", "Generation was cancelled before model loading.")
        if loaded and current["value"] == "sleeping":
            # The router rejects load while the sleeping child process still exists.
            self._transition(model, False, cancelled, timeout)
            current = self.state(model)
        if loaded and current["value"] in {"downloading", "downloaded"}:
            raise ModelError("EXTERNAL_MODEL_NOT_READY", "Finish preparing the selected model in llama.cpp before generating.")
        if not (loaded and current["value"] == "loading"):
            response = self.request(model["endpoint"], "POST", "/models/load" if loaded else "/models/unload",
                                    {"model": model["remote_model"]}, timeout=timeout)
            if response.get("success") is not True:
                raise ModelError("EXTERNAL_LIFECYCLE_FAILED", "The router did not accept the model lifecycle request.")
        deadline = time.monotonic() + timeout
        while True:
            current = self.state(model)
            if current["value"] == desired:
                self._confirmed(model, desired, loaded)
                return
            if loaded and (cancelled() or current.get("failed")):
                raise ModelError("GENERATION_CANCELLED" if cancelled() else "EXTERNAL_LOAD_FAILED",
                                 "The router did not finish loading the selected model.")
            if time.monotonic() >= deadline:
                raise ModelError("EXTERNAL_LIFECYCLE_TIMEOUT", f"The router did not confirm model state: {desired}.")
            time.sleep(.25)

    def _transition_strata(self, model, loaded, cancelled, timeout):
        endpoint = model["endpoint"]
        model_id = model["id"]
        if loaded and cancelled():
            raise ModelError("GENERATION_CANCELLED", "Generation was cancelled before model loading.")
        current = self.strata_status(endpoint)
        if current["model"] != model["remote_model"]:
            raise ModelError("EXTERNAL_MODEL_NOT_FOUND", "The configured Strata model has changed. Reconnect to select it.")
        if loaded:
            if cancelled():
                raise ModelError("GENERATION_CANCELLED", "Generation was cancelled before model loading.")
            if current["loaded"]:
                self._confirmed(model, "loaded", True)
                return
            with self.lock:
                self._revision += 1
                self._snapshot.pop(endpoint, None)
                already_owned = model_id in self._owned
                already_pending = model_id in self._pending_strata_loads
                self._owned.add(model_id)
                self._pending_strata_loads.add(model_id)
        try:
            path = "/v1/load" if loaded else "/v1/unload?wait=5"
            response = self.request(endpoint, "POST", path, {"model": model["remote_model"]},
                                    timeout=timeout if loaded else min(timeout, 12))
        except ModelError as error:
            if isinstance(error.details, dict) and error.details.get("status") == 409:
                if loaded and not already_pending:
                    with self.lock:
                        self._pending_strata_loads.discard(model_id)
                        if not already_owned:
                            self._owned.discard(model_id)
                raise ModelError("STRATA_BUSY", "Strata is running or has queued requests. Try again when it is idle.") from error
            raise
        desired = "loaded" if loaded else "unloaded"
        accepted = ("loaded",) if loaded else ("unloaded", "not loaded")
        if response.get("status") not in accepted:
            raise ModelError("EXTERNAL_LIFECYCLE_FAILED", f"Strata did not confirm the model was {desired}.")
        current = self.strata_status(endpoint)
        if current["model"] != model["remote_model"] or self._strata_state(current) != desired:
            raise ModelError("EXTERNAL_LIFECYCLE_FAILED", f"Strata did not report the model as {desired}.")
        self._confirmed(model, desired, loaded)

    def _confirmed(self, model, state, owned):
        with self.lock:
            self._revision += 1
            self._pending_strata_loads.discard(model["id"])
            if owned:
                self._owned.add(model["id"])
            else:
                self._owned.discard(model["id"])
            previous = self._snapshot.get(model["endpoint"], {})
            states = dict(previous.get("states", {}))
            states[model["id"]] = state
            self._snapshot[model["endpoint"]] = {"states": states, "time": time.monotonic(), "ttl": 2}

    def residency(self):
        with self.lock:
            models = list(self.models.values())
        targets = []
        states = {}
        for endpoint in {model["endpoint"] for model in models}:
            try:
                states.update(self._endpoint_states(endpoint, models))
            except ModelError:
                continue
        with self.lock:
            for model in models:
                state = self._observe_state(model["id"], states.get(model["id"], "unknown"))
                targets.append(self._target_snapshot(model, state))
        return {"targets": targets}

    def _endpoint_states(self, endpoint, models):
        models = [model for model in models if model["endpoint"] == endpoint]
        strata_models = [model for model in models if model.get("server_kind") == "strata"]
        if strata_models:
            try:
                status = self.strata_status(endpoint)
            except ModelError:
                models = [model for model in models if model.get("server_kind") != "strata"]
                if not models:
                    raise
            else:
                state = self._strata_state(status)
                return {model["id"]: state for model in strata_models if model["remote_model"] == status["model"]}
        entries = self.entries(endpoint)
        states = {}
        for model in models:
            matches = [entry for entry in entries if entry["id"] == model["remote_model"]]
            states[model["id"]] = matches[0]["status"]["value"] if len(matches) == 1 else "unknown"
        return states

    def _observe_state(self, model_id, state):
        if state == "unloaded":
            # A timed-out load can still be running on Strata. Only a confirmed unload releases that target.
            if model_id in self._pending_strata_loads:
                return "unknown"
            self._owned.discard(model_id)
        return state

    def _target_snapshot(self, model, state):
        target = {"model_id": model["id"], "endpoint": model["endpoint"],
                  "state": self._transitions.get(model["id"], state),
                  "writer_owned": model["id"] in self._owned}
        if model.get("server_kind") == "strata":
            target["server_kind"] = "strata"
        return target

    def snapshot(self):
        """Serve status immediately; refresh external endpoints outside the request."""
        with self.lock:
            models = list(self.models.values())
            now = time.monotonic()
            targets = []
            stale = set()
            for model in models:
                cached = self._snapshot.get(model["endpoint"])
                fresh = cached and now - cached["time"] < cached["ttl"]
                entries = cached["states"] if fresh else {}
                state = entries.get(model["id"], "unknown")
                targets.append(self._target_snapshot(model, state))
                if not fresh:
                    stale.add(model["endpoint"])
            if stale and not self._refreshing:
                self._refreshing = True
                threading.Thread(target=self._refresh_snapshot, args=(stale, self._revision), daemon=True).start()
            return {"targets": targets}

    def _refresh_snapshot(self, endpoints, revision):
        try:
            with self.lock:
                models = list(self.models.values())
            for endpoint in endpoints:
                try:
                    states = self._endpoint_states(endpoint, models)
                    ttl = 2
                except Exception:
                    states, ttl = {}, 15
                with self.lock:
                    if revision == self._revision:
                        observed = {model_id: self._observe_state(model_id, state) for model_id, state in states.items()}
                        self._snapshot[endpoint] = {"states": observed, "time": time.monotonic(), "ttl": ttl}
        finally:
            with self.lock:
                self._refreshing = False
