"""
Audio processing endpoints - transcription, scoring, and analysis
"""

from typing import Optional, List, Dict, Any
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
import logging

from app.core.auth import get_current_user, CurrentUser
from app.services.transcription import TranscriptionService
from app.services.pronunciation import PronunciationScorer

router = APIRouter()
logger = logging.getLogger(__name__)


# Request/Response models
class TranscribeRequest(BaseModel):
    """Request to transcribe audio"""
    audio_url: str
    language: str = "en"


class TranscribeResponse(BaseModel):
    """Transcription result"""
    transcript: str
    confidence: float
    words: List[Dict[str, Any]]
    duration_seconds: float


class ScoreRequest(BaseModel):
    """Request to score pronunciation"""
    audio_asset_id: str
    expected_text: str
    target_phonemes: Optional[List[str]] = None


class ScoreResponse(BaseModel):
    """Pronunciation scoring result"""
    audio_asset_id: str
    transcript: str
    transcript_confidence: float
    overall_score: int
    accuracy_score: int
    fluency_score: int
    completeness_score: int
    phoneme_results: Dict[str, Dict[str, Any]]
    feedback: str
    feedback_ar: str


class AnalyzeRequest(BaseModel):
    """Full analysis request"""
    audio_url: str
    expected_text: str
    user_id: str


# Endpoints
@router.post("/transcribe", response_model=TranscribeResponse)
async def transcribe_audio(
    request: TranscribeRequest,
    current_user: CurrentUser = Depends(get_current_user)
):
    """
    Transcribe audio file using Whisper

    - Downloads audio from URL
    - Runs through Whisper ASR
    - Returns transcript with word-level timestamps
    """
    try:
        service = TranscriptionService()
        result = await service.transcribe(request.audio_url, request.language)
        return result
    except Exception as e:
        logger.error(f"Transcription failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/score", response_model=ScoreResponse)
async def score_pronunciation(
    request: ScoreRequest,
    current_user: CurrentUser = Depends(get_current_user)
):
    """
    Score pronunciation recording

    - Fetches audio asset
    - Transcribes with Whisper
    - Compares to expected text
    - Applies Arabic-native error detection
    - Returns scores and feedback
    """
    try:
        scorer = PronunciationScorer()
        result = await scorer.score(
            audio_asset_id=request.audio_asset_id,
            expected_text=request.expected_text,
            target_phonemes=request.target_phonemes,
            user_id=current_user.id
        )
        return result
    except Exception as e:
        logger.error(f"Scoring failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/analyze")
async def analyze_audio(
    request: AnalyzeRequest,
    current_user: CurrentUser = Depends(get_current_user)
):
    """
    Full audio analysis pipeline

    - Transcribe
    - Score pronunciation
    - Detect errors
    - Generate feedback
    - Update user phoneme scores
    """
    try:
        # This combines transcription + scoring + database updates
        service = TranscriptionService()
        transcript_result = await service.transcribe(request.audio_url)

        scorer = PronunciationScorer()
        score_result = await scorer.score_from_transcript(
            transcript=transcript_result["transcript"],
            expected_text=request.expected_text,
            user_id=request.user_id
        )

        return {
            "transcription": transcript_result,
            "scoring": score_result,
            "success": True
        }
    except Exception as e:
        logger.error(f"Analysis failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/phonemes/{user_id}")
async def get_phoneme_mastery(
    user_id: str,
    current_user: CurrentUser = Depends(get_current_user)
):
    """
    Get user's phoneme mastery scores

    Returns heatmap data for all tracked phonemes
    """
    # Verify user has access (own data or instructor)
    if current_user.id != user_id and current_user.role not in ["instructor", "admin"]:
        raise HTTPException(status_code=403, detail="Access denied")

    # TODO: Fetch from Supabase
    # For now, return mock data
    return {
        "user_id": user_id,
        "phonemes": [
            {"symbol": "p", "name": "P sound", "mastery_score": 85, "status": "mastered"},
            {"symbol": "b", "name": "B sound", "mastery_score": 90, "status": "mastered"},
            {"symbol": "v", "name": "V sound", "mastery_score": 45, "status": "improving"},
            {"symbol": "f", "name": "F sound", "mastery_score": 70, "status": "improving"},
            {"symbol": "θ", "name": "TH (thin)", "mastery_score": 25, "status": "struggling"},
            {"symbol": "ð", "name": "TH (this)", "mastery_score": 40, "status": "improving"},
            {"symbol": "ɪ", "name": "Short I", "mastery_score": 60, "status": "improving"},
            {"symbol": "iː", "name": "Long EE", "mastery_score": 80, "status": "mastered"},
        ]
    }
