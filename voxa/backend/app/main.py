"""
Voxa API - FastAPI Backend Service
Audio processing, pronunciation scoring, and ML endpoints
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import logging

from app.core.config import settings
from app.api import audio, srs, calls, health

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan events"""
    # Startup
    logger.info("Starting Voxa API...")
    logger.info(f"Environment: {settings.ENVIRONMENT}")

    yield

    # Shutdown
    logger.info("Shutting down Voxa API...")


app = FastAPI(
    title="Voxa API",
    description="Audio processing and ML backend for Voxa language learning app",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs" if settings.ENVIRONMENT != "production" else None,
    redoc_url="/redoc" if settings.ENVIRONMENT != "production" else None,
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Global exception handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={
            "error": "internal_error",
            "message": "An unexpected error occurred",
        }
    )


# Include routers
app.include_router(health.router, tags=["Health"])
app.include_router(audio.router, prefix="/api/v1/audio", tags=["Audio Processing"])
app.include_router(srs.router, prefix="/api/v1/srs", tags=["Spaced Repetition"])
app.include_router(calls.router, prefix="/api/v1/calls", tags=["Calls"])


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "service": "Voxa API",
        "version": "1.0.0",
        "status": "running"
    }
