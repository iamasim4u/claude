"""
Audio transcription service using Whisper
"""

from typing import Dict, List, Any, Optional
import tempfile
import os
import logging
import httpx

from app.core.config import settings

logger = logging.getLogger(__name__)


class TranscriptionService:
    """
    Service for transcribing audio using Whisper

    Supports both local Whisper model and OpenAI API
    """

    def __init__(self):
        self.use_local = settings.USE_LOCAL_WHISPER
        self.model_name = settings.WHISPER_MODEL
        self._model = None

    def _load_local_model(self):
        """Load local Whisper model (lazy loading)"""
        if self._model is None and self.use_local:
            try:
                import whisper
                logger.info(f"Loading Whisper model: {self.model_name}")
                self._model = whisper.load_model(self.model_name)
                logger.info("Whisper model loaded successfully")
            except ImportError:
                logger.warning("Whisper not installed, falling back to API")
                self.use_local = False
            except Exception as e:
                logger.error(f"Failed to load Whisper model: {e}")
                self.use_local = False

    async def transcribe(
        self,
        audio_url: str,
        language: str = "en"
    ) -> Dict[str, Any]:
        """
        Transcribe audio from URL

        Args:
            audio_url: URL to audio file (Supabase storage)
            language: Target language code

        Returns:
            Dictionary with transcript, confidence, words, duration
        """
        # Download audio to temp file
        audio_path = await self._download_audio(audio_url)

        try:
            if self.use_local:
                return await self._transcribe_local(audio_path, language)
            else:
                return await self._transcribe_api(audio_path, language)
        finally:
            # Clean up temp file
            if os.path.exists(audio_path):
                os.remove(audio_path)

    async def _download_audio(self, url: str) -> str:
        """Download audio file to temporary location"""
        async with httpx.AsyncClient() as client:
            response = await client.get(url)
            response.raise_for_status()

            # Create temp file with appropriate extension
            suffix = ".webm" if "webm" in url else ".wav"
            fd, path = tempfile.mkstemp(suffix=suffix)

            with os.fdopen(fd, 'wb') as f:
                f.write(response.content)

            return path

    async def _transcribe_local(
        self,
        audio_path: str,
        language: str
    ) -> Dict[str, Any]:
        """Transcribe using local Whisper model"""
        self._load_local_model()

        if self._model is None:
            raise RuntimeError("Whisper model not available")

        # Run transcription
        result = self._model.transcribe(
            audio_path,
            language=language,
            word_timestamps=True
        )

        # Extract word-level data
        words = []
        if "segments" in result:
            for segment in result["segments"]:
                if "words" in segment:
                    for word in segment["words"]:
                        words.append({
                            "word": word.get("word", "").strip(),
                            "start": word.get("start", 0),
                            "end": word.get("end", 0),
                            "confidence": word.get("probability", 0.0)
                        })

        # Calculate overall confidence
        if words:
            confidence = sum(w["confidence"] for w in words) / len(words)
        else:
            confidence = 0.0

        # Get duration from last word
        duration = words[-1]["end"] if words else 0.0

        return {
            "transcript": result.get("text", "").strip(),
            "confidence": confidence,
            "words": words,
            "duration_seconds": duration
        }

    async def _transcribe_api(
        self,
        audio_path: str,
        language: str
    ) -> Dict[str, Any]:
        """Transcribe using OpenAI Whisper API"""
        if not settings.OPENAI_API_KEY:
            raise RuntimeError("OpenAI API key not configured")

        async with httpx.AsyncClient() as client:
            with open(audio_path, 'rb') as f:
                response = await client.post(
                    "https://api.openai.com/v1/audio/transcriptions",
                    headers={
                        "Authorization": f"Bearer {settings.OPENAI_API_KEY}"
                    },
                    files={
                        "file": (os.path.basename(audio_path), f, "audio/webm")
                    },
                    data={
                        "model": "whisper-1",
                        "language": language,
                        "response_format": "verbose_json",
                        "timestamp_granularities[]": "word"
                    }
                )

            response.raise_for_status()
            result = response.json()

            # Parse API response
            words = []
            if "words" in result:
                for word in result["words"]:
                    words.append({
                        "word": word.get("word", "").strip(),
                        "start": word.get("start", 0),
                        "end": word.get("end", 0),
                        "confidence": 0.9  # API doesn't return confidence per word
                    })

            return {
                "transcript": result.get("text", "").strip(),
                "confidence": 0.9,  # API doesn't return overall confidence
                "words": words,
                "duration_seconds": result.get("duration", 0)
            }
