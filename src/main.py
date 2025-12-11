"""
WellSight AI - Main Application
FastAPI application with Docker networking
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from contextlib import asynccontextmanager
import os

# Import routers
from src.services.api import router as api_router, get_db_pool


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan events"""
    # Startup
    print("🚀 Starting WellSight AI...")
    
    # Initialize database pool
    pool = await get_db_pool()
    print(f"✅ Database pool created: {pool.get_size()} connections")
    
    yield
    
    # Shutdown
    print("🛑 Shutting down WellSight AI...")
    if pool:
        await pool.close()
        print("✅ Database pool closed")


# Create FastAPI app
app = FastAPI(
    title="WellSight AI",
    description="AI-powered predictive maintenance for oil wells",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# GZip compression
app.add_middleware(GZipMiddleware, minimum_size=1000)

# Include API router
app.include_router(api_router, prefix="/api/v1", tags=["wells"])


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "wellsight-ai",
        "version": "1.0.0"
    }


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "WellSight AI - Predictive Maintenance API",
        "docs": "/docs",
        "health": "/health"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "src.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
