"""
Pronunciation scoring service with Arabic-native error detection
"""

from typing import Dict, List, Any, Optional
import re
import logging
from difflib import SequenceMatcher

from app.services.transcription import TranscriptionService

logger = logging.getLogger(__name__)


# Arabic-native English error patterns
ARABIC_NATIVE_ERRORS = {
    # P/B confusion (Arabic has /b/ but not /p/)
    "p_to_b": {
        "pattern": r"\bp(?=[aeiou])",
        "replacement": "b",
        "phoneme": "p",
        "feedback_en": "Push more air when making the /p/ sound. Your lips should 'pop' open with a small burst of air.",
        "feedback_ar": "ادفع المزيد من الهواء عند نطق صوت /p/. يجب أن تنفتح شفتاك بـ'فرقعة' صغيرة من الهواء."
    },

    # V/F confusion (Arabic lacks /v/)
    "v_to_f": {
        "pattern": r"v",
        "replacement": "f",
        "phoneme": "v",
        "feedback_en": "For /v/, bite your lower lip gently and vibrate your vocal cords. You should feel the buzzing.",
        "feedback_ar": "لنطق /v/، عض شفتك السفلى برفق واهتز حبالك الصوتية. يجب أن تشعر بالاهتزاز."
    },

    # TH (voiced) → D/Z
    "th_voiced_to_d": {
        "pattern": r"(?:th)(?=is|at|e\b|ey|em|en)",
        "replacement": "d",
        "phoneme": "ð",
        "feedback_en": "Put your tongue between your teeth for 'th' in words like 'this'. Feel the vibration as air flows.",
        "feedback_ar": "ضع لسانك بين أسنانك لنطق 'th' في كلمات مثل 'this'. اشعر بالاهتزاز مع تدفق الهواء."
    },

    # TH (voiceless) → S/T
    "th_voiceless_to_s": {
        "pattern": r"(?:th)(?=ink|ree|ank|ird|ough)",
        "replacement": "s",
        "phoneme": "θ",
        "feedback_en": "For 'th' in 'think', place your tongue between your teeth and blow air gently. No vibration needed.",
        "feedback_ar": "لنطق 'th' في 'think'، ضع لسانك بين أسنانك وانفخ الهواء برفق. لا حاجة للاهتزاز."
    },

    # Short I vs Long EE
    "short_i_to_ee": {
        "pattern": r"(?:i)(?=t\b|s\b|p\b|n\b|d\b)",
        "replacement": "ee",
        "phoneme": "ɪ",
        "feedback_en": "Keep the /i/ sound short and relaxed, like in 'sit'. Don't stretch it to sound like 'seat'.",
        "feedback_ar": "اجعل صوت /i/ قصيراً ومسترخياً، مثل 'sit'. لا تمدده ليبدو مثل 'seat'."
    },
}


class PronunciationScorer:
    """
    Scores pronunciation with focus on Arabic-native error patterns

    MVP Implementation:
    - Heuristic-based scoring
    - Text comparison with error pattern detection
    - Feedback generation

    V2 (Future):
    - Phoneme alignment
    - Acoustic feature analysis
    - ML-based scoring
    """

    def __init__(self):
        self.transcription_service = TranscriptionService()

    async def score(
        self,
        audio_asset_id: str,
        expected_text: str,
        target_phonemes: Optional[List[str]] = None,
        user_id: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Score a pronunciation recording

        Args:
            audio_asset_id: ID of audio asset in Supabase
            expected_text: What the user was supposed to say
            target_phonemes: Specific phonemes to focus on
            user_id: User ID for personalized feedback

        Returns:
            Scoring results with feedback
        """
        # TODO: Fetch audio URL from Supabase using audio_asset_id
        # For now, assume audio_asset_id is a URL
        audio_url = audio_asset_id

        # Transcribe
        transcription = await self.transcription_service.transcribe(audio_url)

        # Score
        return await self.score_from_transcript(
            transcript=transcription["transcript"],
            expected_text=expected_text,
            user_id=user_id,
            confidence=transcription.get("confidence", 0.5),
            words=transcription.get("words", [])
        )

    async def score_from_transcript(
        self,
        transcript: str,
        expected_text: str,
        user_id: Optional[str] = None,
        confidence: float = 0.5,
        words: Optional[List[Dict]] = None
    ) -> Dict[str, Any]:
        """
        Score pronunciation from existing transcription
        """
        # Normalize texts
        transcript_norm = self._normalize_text(transcript)
        expected_norm = self._normalize_text(expected_text)

        # Calculate accuracy score (text similarity)
        accuracy_score = self._calculate_accuracy(transcript_norm, expected_norm)

        # Calculate fluency score (based on word timing if available)
        fluency_score = self._calculate_fluency(words) if words else 70

        # Calculate completeness
        completeness_score = self._calculate_completeness(transcript_norm, expected_norm)

        # Detect Arabic-native errors
        phoneme_results = self._detect_errors(transcript_norm, expected_norm)

        # Generate feedback
        feedback_en, feedback_ar = self._generate_feedback(
            phoneme_results, accuracy_score
        )

        # Calculate overall score
        overall_score = int(
            accuracy_score * 0.5 +
            fluency_score * 0.3 +
            completeness_score * 0.2
        )

        return {
            "audio_asset_id": "",  # Would be set if scoring from asset
            "transcript": transcript,
            "transcript_confidence": confidence,
            "overall_score": overall_score,
            "accuracy_score": accuracy_score,
            "fluency_score": fluency_score,
            "completeness_score": completeness_score,
            "phoneme_results": phoneme_results,
            "feedback": feedback_en,
            "feedback_ar": feedback_ar
        }

    def _normalize_text(self, text: str) -> str:
        """Normalize text for comparison"""
        # Lowercase
        text = text.lower()
        # Remove punctuation
        text = re.sub(r'[^\w\s]', '', text)
        # Normalize whitespace
        text = ' '.join(text.split())
        return text

    def _calculate_accuracy(self, transcript: str, expected: str) -> int:
        """Calculate accuracy score based on text similarity"""
        if not expected:
            return 0

        # Use SequenceMatcher for fuzzy comparison
        ratio = SequenceMatcher(None, transcript, expected).ratio()

        # Scale to 0-100
        return int(ratio * 100)

    def _calculate_fluency(self, words: List[Dict]) -> int:
        """Calculate fluency score based on timing"""
        if not words or len(words) < 2:
            return 70  # Default

        # Calculate pause durations between words
        pauses = []
        for i in range(1, len(words)):
            pause = words[i].get("start", 0) - words[i-1].get("end", 0)
            if pause > 0:
                pauses.append(pause)

        if not pauses:
            return 70

        # Average pause duration
        avg_pause = sum(pauses) / len(pauses)

        # Penalize long pauses
        if avg_pause > 1.0:
            return 50
        elif avg_pause > 0.5:
            return 70
        elif avg_pause > 0.3:
            return 85
        else:
            return 95

    def _calculate_completeness(self, transcript: str, expected: str) -> int:
        """Calculate completeness score"""
        if not expected:
            return 0

        expected_words = set(expected.split())
        transcript_words = set(transcript.split())

        if not expected_words:
            return 100

        matched = len(expected_words & transcript_words)
        return int((matched / len(expected_words)) * 100)

    def _detect_errors(self, transcript: str, expected: str) -> Dict[str, Dict]:
        """Detect Arabic-native error patterns"""
        results = {}

        for error_name, error_info in ARABIC_NATIVE_ERRORS.items():
            phoneme = error_info["phoneme"]

            # Check if this phoneme should be in the expected text
            if error_info["pattern"] and re.search(error_info["pattern"], expected, re.IGNORECASE):
                # Check if error pattern exists in transcript
                # This is a simplified check - real implementation would use phoneme alignment

                # Simple heuristic: check if expected pattern matches transcript
                expected_match = re.search(error_info["pattern"], expected, re.IGNORECASE)
                transcript_match = re.search(error_info["pattern"], transcript, re.IGNORECASE)

                if expected_match:
                    # Determine if error occurred
                    if transcript_match:
                        # Likely correct
                        status = "correct"
                        score = 85
                    else:
                        # Possible substitution error
                        status = "needs_work"
                        score = 45

                    results[phoneme] = {
                        "score": score,
                        "status": status,
                        "error_type": error_name if status == "needs_work" else None,
                        "feedback_en": error_info["feedback_en"],
                        "feedback_ar": error_info["feedback_ar"]
                    }

        return results

    def _generate_feedback(
        self,
        phoneme_results: Dict,
        overall_score: int
    ) -> tuple:
        """Generate personalized feedback"""

        # Find the weakest phoneme
        weakest = None
        lowest_score = 100

        for phoneme, result in phoneme_results.items():
            if result["score"] < lowest_score:
                lowest_score = result["score"]
                weakest = result

        # Generate feedback
        if overall_score >= 85:
            feedback_en = "Excellent pronunciation! Keep up the great work."
            feedback_ar = "نطق ممتاز! استمر في العمل الرائع."
        elif overall_score >= 70:
            feedback_en = "Good job! "
            feedback_ar = "عمل جيد! "

            if weakest and weakest.get("feedback_en"):
                feedback_en += weakest["feedback_en"]
                feedback_ar += weakest["feedback_ar"]
        else:
            feedback_en = "Let's keep practicing! "
            feedback_ar = "لنستمر في التدريب! "

            if weakest and weakest.get("feedback_en"):
                feedback_en += weakest["feedback_en"]
                feedback_ar += weakest["feedback_ar"]

        return feedback_en, feedback_ar
