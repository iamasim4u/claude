"""
Authentication utilities for verifying Supabase JWT tokens
"""

from typing import Optional
from fastapi import HTTPException, Security, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
from pydantic import BaseModel
import logging

from app.core.config import settings

logger = logging.getLogger(__name__)
security = HTTPBearer()


class TokenPayload(BaseModel):
    """JWT token payload"""
    sub: str  # User ID
    email: Optional[str] = None
    role: str = "learner"
    exp: int


class CurrentUser(BaseModel):
    """Current authenticated user"""
    id: str
    email: Optional[str] = None
    role: str = "learner"


def verify_token(token: str) -> TokenPayload:
    """Verify Supabase JWT token"""
    try:
        # Decode without verification first to check structure
        # In production, verify with Supabase JWT secret
        payload = jwt.decode(
            token,
            settings.SUPABASE_JWT_SECRET or "dev-secret",
            algorithms=["HS256"],
            options={"verify_signature": bool(settings.SUPABASE_JWT_SECRET)}
        )

        return TokenPayload(
            sub=payload.get("sub"),
            email=payload.get("email"),
            role=payload.get("user_metadata", {}).get("role", "learner"),
            exp=payload.get("exp", 0)
        )
    except JWTError as e:
        logger.error(f"JWT verification failed: {e}")
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Security(security)
) -> CurrentUser:
    """Get current authenticated user from JWT token"""
    token = credentials.credentials
    payload = verify_token(token)

    return CurrentUser(
        id=payload.sub,
        email=payload.email,
        role=payload.role
    )


async def get_current_instructor(
    current_user: CurrentUser = Depends(get_current_user)
) -> CurrentUser:
    """Require instructor or admin role"""
    if current_user.role not in ["instructor", "admin"]:
        raise HTTPException(
            status_code=403,
            detail="Instructor access required"
        )
    return current_user


async def get_current_admin(
    current_user: CurrentUser = Depends(get_current_user)
) -> CurrentUser:
    """Require admin role"""
    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Admin access required"
        )
    return current_user
