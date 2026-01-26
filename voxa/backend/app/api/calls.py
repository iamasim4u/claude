"""
Voice call booking and Jitsi room management
"""

from typing import Optional
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
import uuid
import logging

from app.core.auth import get_current_user, CurrentUser
from app.core.config import settings

router = APIRouter()
logger = logging.getLogger(__name__)


class CreateRoomRequest(BaseModel):
    """Request to create Jitsi room for booking"""
    booking_id: str


class CreateRoomResponse(BaseModel):
    """Jitsi room creation result"""
    booking_id: str
    jitsi_room_id: str
    jitsi_room_url: str


class BroadcastRequest(BaseModel):
    """Broadcast notification request"""
    instructor_id: str
    title: str
    title_ar: Optional[str] = None
    body: str
    body_ar: Optional[str] = None


def generate_room_id() -> str:
    """Generate unique Jitsi room ID"""
    unique_id = str(uuid.uuid4())[:8]
    return f"{settings.JITSI_ROOM_PREFIX}-{unique_id}"


def get_room_url(room_id: str) -> str:
    """Get full Jitsi room URL"""
    return f"https://{settings.JITSI_DOMAIN}/{room_id}"


@router.post("/create-room", response_model=CreateRoomResponse)
async def create_jitsi_room(
    request: CreateRoomRequest,
    current_user: CurrentUser = Depends(get_current_user)
):
    """
    Create Jitsi Meet room for a booking

    - Generates unique room ID
    - Updates booking with room URL
    - Returns room URL for both parties
    """
    # TODO: Verify booking exists and user has access
    # TODO: Update booking in Supabase

    room_id = generate_room_id()
    room_url = get_room_url(room_id)

    logger.info(f"Created Jitsi room {room_id} for booking {request.booking_id}")

    return CreateRoomResponse(
        booking_id=request.booking_id,
        jitsi_room_id=room_id,
        jitsi_room_url=room_url
    )


@router.post("/broadcast")
async def send_broadcast(
    request: BroadcastRequest,
    current_user: CurrentUser = Depends(get_current_user)
):
    """
    Send broadcast notification to all learners

    Requires instructor or admin role
    """
    if current_user.role not in ["instructor", "admin"]:
        raise HTTPException(status_code=403, detail="Instructor access required")

    # TODO: Fetch all learners assigned to instructor
    # TODO: Create notifications in Supabase
    # TODO: Send push notifications

    logger.info(f"Broadcast sent by {current_user.id}: {request.title}")

    return {
        "success": True,
        "message": "Broadcast sent",
        "recipients_count": 0  # TODO: Return actual count
    }


@router.get("/upcoming/{user_id}")
async def get_upcoming_calls(
    user_id: str,
    current_user: CurrentUser = Depends(get_current_user)
):
    """
    Get upcoming call bookings for user

    Returns both as learner and as instructor
    """
    if current_user.id != user_id and current_user.role not in ["instructor", "admin"]:
        raise HTTPException(status_code=403, detail="Access denied")

    # TODO: Fetch from Supabase
    return {
        "user_id": user_id,
        "as_learner": [],
        "as_instructor": []
    }
