from __future__ import annotations

import re
from typing import Any

from .references import reference_tags


def dialogue_lines(text: str) -> list[str]:
    return [value.strip() for value in re.findall(r"(?is)<d>.*?</d>", text)]


def normalize_reference_dialogue(prompt: str, mode: str) -> str:
    """Keep repeated dialogue in reference summaries as quoted text, not another utterance."""
    if mode != "Reference":
        return prompt
    description = re.search(r"(?ims)^detailed_description\s*:\s*(.*?)^overall_soundscape\s*:", prompt)
    if not description:
        return prompt
    before, after = prompt[:description.start(1)], prompt[description.end(1):]
    for dialogue in dialogue_lines(description.group(1)):
        quoted = re.sub(r"(?is)^<d>\s*(?:\[[^]]+\]\s*)?(.*?)</d>$", r'“\1”', dialogue)
        before, after = before.replace(dialogue, quoted), after.replace(dialogue, quoted)
    return before + description.group(1) + after


def normalize_single_speaker(prompt: str, mode: str) -> str:
    """Label one unambiguous existing utterance without asking the LLM to rewrite it."""
    if mode != "Reference" or len(dialogue_lines(prompt)) != 1:
        return prompt
    if re.search(r"\(S\d+|<Audio\s+\d+>", prompt, re.IGNORECASE):
        return prompt
    definitions = re.search(r"(?ims)^subject_definitions\s*:(.*?)^summary\s*:", prompt)
    description = re.search(r"(?ims)^detailed_description\s*:\s*(.*?)^overall_soundscape\s*:", prompt)
    if not definitions or not description:
        return prompt
    subjects = set(re.findall(r"(?im)^\s*<Subject\s+(\d+)>", definitions.group(1)))
    if len(subjects) != 1:
        return prompt
    text = description.group(1)
    dialogue = re.search(r"<d>", text, re.IGNORECASE)
    if not dialogue:
        return prompt
    prefix = text[:dialogue.start()]
    verb = re.search(
        r"\b(says?|asks?|replies|whispers?|shouts?|sings?|exclaims?|answers?|speaks?)\b[^.!?\n<>]*$",
        prefix, re.IGNORECASE,
    )
    if not verb:
        return prompt
    subject = next(iter(subjects))
    speaker = re.search(
        rf"(?:\b(?:she|he|it)\b|<Subject\s+{re.escape(subject)}>)[^.!?\n<>]{{0,240}}$",
        prefix[:verb.start()], re.IGNORECASE,
    )
    if not speaker:
        return prompt
    position = description.start(1) + verb.start()
    return prompt[:position] + "(S1) " + prompt[position:]


def unexpected_audio_task(task_label: str | None, expected_tags: set[str]) -> bool:
    if any(tag.startswith("<Audio ") for tag in expected_tags):
        return False
    return bool(task_label and re.search(r"\baudio\s+(?:reuse|reference)\b", task_label, re.IGNORECASE))


def explicit_constraint_violations(creative_brief: str, prompt: str) -> list[str]:
    violations: list[str] = []
    if re.search(r"(?i)\b(?:no cuts?|without cuts?|single continuous shot|one continuous shot)\b", creative_brief):
        if re.search(r"(?i)\[Shot\s+[2-9]\d*\]|\bcut(?:s)?\s+to\b", prompt):
            violations.append("the user explicitly requested one continuous shot without cuts")
    if re.search(r"(?i)\b(?:static|locked(?:-off)?|fixed)\s+camera\b|\bno camera movement\b", creative_brief):
        if CAMERA_MOVEMENT.search(prompt):
            violations.append("the user explicitly requested a static camera")

    motion_only_videos: set[str] = set()
    for clause in re.split(r"[.\n;]+", creative_brief):
        if re.search(r"(?i)\b(?:only|solely)\b", clause) and re.search(
            r"(?i)\b(?:motion|movement|dance|choreograph\w*)\b", clause
        ):
            motion_only_videos.update(re.findall(r"(?i)\bVideo\s+([1-3])\b", clause))
    excluded_trait = (
        r"(?:environment|background|setting|location|lighting|performer|identity|clothing|wardrobe|"
        r"outfit|audio|soundtrack)"
    )
    for number in sorted(motion_only_videos, key=int):
        tag = rf"<\s*Video\s+{re.escape(number)}\s*>"
        provenance = re.compile(
            rf"(?i)\b{excluded_trait}\b[^.\n]{{0,90}}\b(?:from|of|in)\s*{tag}|"
            rf"{tag}[^.\n]{{0,90}}\b(?:provides?|defines?|supplies?|is used for)\s+(?:the\s+)?{excluded_trait}\b"
        )
        if provenance.search(prompt):
            violations.append(f"<Video {number}> is assigned only to motion but supplies an excluded source trait")
    return violations


CAMERA_MOVEMENT = re.compile(
    r"(?i)\b(?:zoom(?:s|ed|ing)?|pan(?:s|ned|ning)?|doll(?:y|ies|ied|ying)|tracking shot|"
    r"camera\s+(?:moves?|pulls?|pushes?|pans?|zooms?|tracks?|dollies?))\b"
)


def audit_failures(audit: dict[str, Any]) -> list[str]:
    failures: list[str] = []
    if audit.get("missing_sections"):
        failures.append("missing required sections")
    if audit.get("section_order_valid") is False:
        failures.append("incorrect section order")
    if audit.get("missing_task_label"):
        failures.append("missing summary task label")
    if audit.get("missing_shot_marker"):
        failures.append("missing [Shot 1] marker")
    if audit.get("invalid_timestamps"):
        failures.append("invalid target timestamps")
    if audit.get("internal_video_representation_terms"):
        failures.append("internal contact-sheet language")
    if audit.get("missing_dialogue_source"):
        failures.append("dialogue without a stable speaker ID")
    if audit.get("missing_reference_tags"):
        failures.append("generated draft is missing required reference tags: " + ", ".join(audit["missing_reference_tags"]))
    if audit.get("unexpected_reference_tags"):
        failures.append("unexpected reference tags: " + ", ".join(audit["unexpected_reference_tags"]))
    if audit.get("unexpected_audio_task"):
        failures.append("audio reference/reuse declared without a canonically requested uploaded audio reference")
    failures.extend(audit.get("explicit_constraint_violations") or [])
    return failures


def narrow_repair_messages(
    assembled: dict[str, Any],
    draft: str,
    violations: list[str],
    expected_tags: set[str],
    duration_seconds: float | int | None,
    allowed_reference_tags: set[str] | None = None,
) -> list[dict[str, str]]:
    original_request = next(message["content"] for message in assembled["messages"] if message["role"] == "user")
    required_tags = ", ".join(sorted(expected_tags)) or "none"
    allowed_tags = ", ".join(sorted(allowed_reference_tags if allowed_reference_tags is not None else expected_tags)) or "none"
    return [
        {
            "role": "system",
            "content": (
                "This is a narrow correction pass, not a new prompt-generation pass. Correct only the exact violations "
                "listed below and preserve every other supported fact, reference role, action, dialogue line, shot, and "
                "creative choice unchanged. Return the complete corrected prompt with no commentary. The required "
                f"numbered media tags are: {required_tags}. The exact allowed numbered media tags are: {allowed_tags}. "
                "Do not add any other media tag. Requested music without a canonically assigned uploaded audio "
                "reference belongs only in non_diegetic_music and is not audio reference or reuse. Target "
                f"timestamps must use MM:SS.mmm and remain within {duration_seconds} seconds. Violations: "
                + "; ".join(violations)
            ),
        },
        {
            "role": "user",
            "content": f"ORIGINAL REQUEST:\n{original_request}\n\nDRAFT TO CORRECT:\n{draft}",
        },
    ]


def multimodal_repair_messages(
    original_messages: list[dict[str, Any]],
    draft: str,
    violations: list[str],
    expected_tags: set[str],
    duration_seconds: float | int | None,
    allowed_reference_tags: set[str] | None = None,
) -> list[dict[str, Any]]:
    """Continue the original multimodal conversation for one constrained repair pass."""
    required_tags = ", ".join(sorted(expected_tags)) or "none"
    allowed_tags = ", ".join(sorted(allowed_reference_tags if allowed_reference_tags is not None else expected_tags)) or "none"
    correction = (
        "CORRECTION PASS: The draft above failed only the objective checks listed below. "
        "Re-read the same uploaded reference media and original request, then return the complete corrected prompt "
        "with no commentary. Every required uploaded reference must be accounted for with its exact numbered media "
        "tag, but it does not need to become a primary scene element. Preserve every supported fact, reference role, "
        "action, dialogue line, shot, and creative choice that does not conflict with the listed checks. The exact "
        f"required numbered media tags are: {required_tags}. The exact allowed numbered media tags are: {allowed_tags}. "
        "Do not add any other media tag. Requested music without a canonically assigned uploaded audio reference "
        "belongs only in non_diegetic_music and is not audio reference or reuse. Target "
        f"timestamps must use MM:SS.mmm and remain within {duration_seconds} seconds. Objective failures: "
        + "; ".join(violations)
    )
    return [
        *original_messages,
        {"role": "assistant", "content": draft},
        {"role": "user", "content": correction},
    ]
