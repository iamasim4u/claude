"""
Application configuration using Pydantic settings
"""

from typing import List
from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    """Application settings"""

    # Environment
    ENVIRONMENT: str = "development"

    # API
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8000

    # Supabase
    SUPABASE_URL: str = ""
    SUPABASE_KEY: str = ""  # Service role key for backend
    SUPABASE_JWT_SECRET: str = ""

    # OpenAI / Whisper
    OPENAI_API_KEY: str = ""
    USE_LOCAL_WHISPER: bool = True  # Use local Whisper model vs API
    WHISPER_MODEL: str = "base"  # tiny, base, small, medium, large

    # Storage
    AUDIO_BUCKET: str = "audio-recordings"
    VIDEO_BUCKET: str = "video-recordings"

    # CORS
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:8081",
        "exp://localhost:8081",
    ]

    # Rate limiting
    RATE_LIMIT_REQUESTS: int = 100
    RATE_LIMIT_WINDOW: int = 60  # seconds

    # Audio processing
    MAX_AUDIO_DURATION: int = 300  # seconds (5 minutes)
    MAX_AUDIO_SIZE: int = 50 * 1024 * 1024  # 50MB

    # Jitsi
    JITSI_DOMAIN: str = "meet.jit.si"
    JITSI_ROOM_PREFIX: str = "voxa-session"

    class Config:
        env_file = ".env"
        case_sensitive = True


@lru_cache()
def get_settings() -> Settings:
    """Get cached settings instance"""
    return Settings()


settings = get_settings()
