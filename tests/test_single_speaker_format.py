import unittest

from backend.prompt_audit import audit_prompt
from backend.prompt_repair import dialogue_lines, normalize_reference_dialogue, normalize_single_speaker


def prompt(description, definitions="<Subject 1> is the woman in <Picture 1>."):
    return (
        f"subject_definitions:\n{definitions}\n\n"
        "summary:\n[reference generation] One static shot.\n\n"
        "retention_analysis:\n<Subject 1>: fully_preserved.\n\n"
        f"detailed_description:\n2D animation. [Shot 1] {description}\n\n"
        "overall_soundscape:\nN/A\n\nnon_diegetic_music:\nN/A"
    )


class SingleSpeakerFormatTests(unittest.TestCase):
    def test_single_known_actor_gets_an_id_at_the_existing_speaking_action(self):
        original = prompt('As she crouches, she looks forward and says calmly, <d>[Chinese] 你好啊</d>.')
        fixed = normalize_single_speaker(original, "Reference")
        self.assertEqual(fixed, original.replace("says calmly", "(S1) says calmly"))
        self.assertEqual(dialogue_lines(fixed), dialogue_lines(original))
        self.assertTrue(audit_prompt(fixed)["official_format_pass"])

    def test_numbered_actor_can_be_the_explicit_speaker(self):
        original = prompt('<Subject 1> quietly replies <d>[English] Hello.</d>.')
        self.assertIn('(S1) replies', normalize_single_speaker(original, "Reference"))

    def test_shared_subject_with_action_and_delivery_qualifiers(self):
        original = prompt('As he crouches, he turns his head forward and, with a calm, gentle delivery, says <d>[Chinese] 你好啊</d>.')
        fixed = normalize_single_speaker(original, "Reference")
        self.assertEqual(fixed, original.replace("says <d>", "(S1) says <d>"))
        self.assertEqual(dialogue_lines(fixed), dialogue_lines(original))

    def test_existing_speaker_id_is_preserved(self):
        original = prompt('She (S2) says <d>[English] Hello.</d>.')
        self.assertEqual(normalize_single_speaker(original, "Reference"), original)

    def test_multiple_dialogue_lines_are_not_guessed(self):
        original = prompt('She says <d>Hi.</d> Then she says <d>Bye.</d>')
        self.assertEqual(normalize_single_speaker(original, "Reference"), original)

    def test_multiple_subjects_are_not_guessed(self):
        original = prompt('She says <d>Hi.</d>', '<Subject 1> is one woman.\n<Subject 2> is another woman.')
        self.assertEqual(normalize_single_speaker(original, "Reference"), original)

    def test_unidentified_voice_is_not_guessed(self):
        original = prompt('A voice says <d>Hi.</d>')
        self.assertEqual(normalize_single_speaker(original, "Reference"), original)

    def test_audio_references_are_not_reassigned(self):
        original = prompt('She says <d>Hi.</d>', '<Subject 1> is the woman.\n<Audio 1> is a voiceover.')
        self.assertEqual(normalize_single_speaker(original, "Reference"), original)

    def test_dialogue_that_already_precedes_the_actor_is_not_changed(self):
        original = prompt('<d>Hi.</d> The woman appears after the voice.')
        self.assertEqual(normalize_single_speaker(original, "Reference"), original)

    def test_non_reference_mode_is_unchanged(self):
        original = prompt('She says <d>Hi.</d>')
        self.assertEqual(normalize_single_speaker(original, "T2VA"), original)

    def test_summary_copy_is_plain_text_and_timeline_dialogue_stays_exact(self):
        original = prompt('She (S1) says <d>[Chinese] 你好啊</d>.').replace(
            "One static shot.", "She crouches and says <d>[Chinese] 你好啊</d>.",
        )
        fixed = normalize_reference_dialogue(original, "Reference")
        self.assertIn('summary:\n[reference generation] She crouches and says “你好啊”.', fixed)
        self.assertEqual(dialogue_lines(fixed), ['<d>[Chinese] 你好啊</d>'])
        self.assertEqual(fixed.split('detailed_description:', 1)[1], original.split('detailed_description:', 1)[1])

    def test_distinct_summary_dialogue_is_left_for_review(self):
        original = prompt('She (S1) says <d>Hi.</d>.').replace("One static shot.", "<d>Different words.</d>")
        self.assertEqual(normalize_reference_dialogue(original, "Reference"), original)

    def test_repeated_timeline_utterances_are_not_deleted(self):
        original = prompt('She (S1) says <d>Hi.</d>. Later she (S1) says <d>Hi.</d>.')
        self.assertEqual(normalize_reference_dialogue(original, "Reference"), original)


if __name__ == "__main__":
    unittest.main()
