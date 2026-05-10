# pyrefly: ignore [missing-import]
from fastapi import FastAPI
# pyrefly: ignore [missing-import]
from fastapi.middleware.cors import CORSMiddleware

import os
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    try:
        await db.command("ping")
        print("[OK] Successfully connected to MongoDB Atlas!")
    except Exception as e:
        print(f"[ERROR] Could not connect to MongoDB: {e}")
    yield
    # Shutdown logic can go here if needed

app = FastAPI(
    title="Farmer Support API",
    description="API for the Farmer Support Application",
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS for Next.js frontend
# Read allowed origins from env or default to localhost for dev
allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins, 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from database import db
from api.ml_routes import router as ml_router
from api.weather_routes import router as weather_router
from api.chat_routes import router as chat_router
from api.market_routes import router as market_router

# Include Routers
app.include_router(ml_router)
app.include_router(weather_router)
app.include_router(chat_router)
app.include_router(market_router)

@app.get("/")
async def root():
    return {"message": "Farmer Support API is running"}

@app.get("/api/health")
async def health_check():
    """Diagnostic endpoint to check database connectivity."""
    try:
        from database import client
        # Use ismaster to check connectivity without needing full DB auth access if only checking connection
        await client.admin.command('ismaster')
        return {"status": "healthy", "database": "connected", "note": "MongoDB Atlas connection is stable."}
    except Exception as e:
        error_msg = str(e)
        suggestion = "Check your MongoDB Atlas IP Whitelist settings." if "selection timeout" in error_msg.lower() else "Check your MONGODB_URI/SSL settings."
        return {
            "status": "unhealthy", 
            "database": "disconnected", 
            "error": error_msg,
            "suggestion": suggestion
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
