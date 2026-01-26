"""
Spaced Repetition System endpoints
"""

from typing import Optional
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from datetime import datetime, timedelta
import logging

from app.core.auth import get_current_user, CurrentUser

router = APIRouter()
logger = logging.getLogger(__name__)


class SRSUpdateRequest(BaseModel):
    """Request to update SRS item after review"""
    srs_item_id: str
    quality: int  # 0-5 (SM-2 scale)


class SRSUpdateResponse(BaseModel):
    """SRS update result"""
    srs_item_id: str
    new_interval_days: int
    next_review_at: str
    ease_factor: float
    status: str


def calculate_sm2(
    quality: int,
    repetitions: int,
    ease_factor: float,
    interval: int
) -> tuple:
    """
    SM-2 algorithm implementation

    Args:
        quality: Response quality (0-5)
        repetitions: Number of successful repetitions
        ease_factor: Current ease factor
        interval: Current interval in days

    Returns:
        (new_interval, new_ease_factor, new_repetitions)
    """
    # Quality must be 0-5
    quality = max(0, min(5, quality))

    if quality >= 3:
        # Correct response
        if repetitions == 0:
            new_interval = 1
        elif repetitions == 1:
            new_interval = 6
        else:
            new_interval = round(interval * ease_factor)

        new_repetitions = repetitions + 1

        # Update ease factor
        new_ease_factor = ease_factor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    else:
        # Incorrect response - reset
        new_interval = 1
        new_repetitions = 0
        new_ease_factor = ease_factor - 0.2

    # Ease factor minimum
    new_ease_factor = max(1.3, new_ease_factor)

    return new_interval, new_ease_factor, new_repetitions


@router.post("/update", response_model=SRSUpdateResponse)
async def update_srs_item(
    request: SRSUpdateRequest,
    current_user: CurrentUser = Depends(get_current_user)
):
    """
    Update SRS item after a review

    Uses SM-2 algorithm to calculate next review interval
    """
    # Validate quality
    if not 0 <= request.quality <= 5:
        raise HTTPException(status_code=400, detail="Quality must be 0-5")

    # TODO: Fetch current item from Supabase
    # For now, use defaults
    current_repetitions = 0
    current_ease_factor = 2.5
    current_interval = 1

    # Calculate new values
    new_interval, new_ease_factor, new_repetitions = calculate_sm2(
        quality=request.quality,
        repetitions=current_repetitions,
        ease_factor=current_ease_factor,
        interval=current_interval
    )

    # Calculate next review date
    next_review = datetime.utcnow() + timedelta(days=new_interval)

    # Determine status
    if new_repetitions >= 5:
        status = "graduated"
    elif new_repetitions > 0:
        status = "review"
    else:
        status = "learning"

    # TODO: Update in Supabase

    return SRSUpdateResponse(
        srs_item_id=request.srs_item_id,
        new_interval_days=new_interval,
        next_review_at=next_review.isoformat(),
        ease_factor=round(new_ease_factor, 2),
        status=status
    )


@router.get("/due/{user_id}")
async def get_due_items(
    user_id: str,
    limit: int = 20,
    current_user: CurrentUser = Depends(get_current_user)
):
    """
    Get SRS items due for review

    Returns items where next_review_at <= now
    """
    if current_user.id != user_id and current_user.role not in ["instructor", "admin"]:
        raise HTTPException(status_code=403, detail="Access denied")

    # TODO: Fetch from Supabase
    # For now, return mock data
    return {
        "user_id": user_id,
        "due_count": 12,
        "items": [
            {
                "id": "item-1",
                "item_type": "vocabulary",
                "word": "Hello",
                "word_ar": "مرحبا",
                "status": "review"
            },
            {
                "id": "item-2",
                "item_type": "phoneme",
                "symbol": "θ",
                "name": "TH sound",
                "status": "learning"
            }
        ]
    }


@router.get("/stats/{user_id}")
async def get_srs_stats(
    user_id: str,
    current_user: CurrentUser = Depends(get_current_user)
):
    """
    Get SRS statistics for user

    Returns counts by status and upcoming reviews
    """
    if current_user.id != user_id and current_user.role not in ["instructor", "admin"]:
        raise HTTPException(status_code=403, detail="Access denied")

    # TODO: Fetch from Supabase
    return {
        "user_id": user_id,
        "total_items": 150,
        "by_status": {
            "new": 45,
            "learning": 30,
            "review": 50,
            "graduated": 25
        },
        "due_today": 12,
        "due_this_week": 45,
        "streak_days": 5,
        "reviews_today": 8
    }
