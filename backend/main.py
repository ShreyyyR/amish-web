import logging
import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from routers import contact, careers

# Rate limiting
limiter = Limiter(key_func=get_remote_address, default_limits=["10/minute"])
app = FastAPI(title="Harsoor Architects API", version="1.0.0")

# Load environment variables
load_dotenv()

# Configure logging
log_level = os.getenv("LOG_LEVEL", "INFO").upper()
logging.basicConfig(
    level=getattr(logging, log_level),
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.StreamHandler(),
        logging.FileHandler('app.log', mode='a')
    ]
)
logger = logging.getLogger(__name__)

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
app.add_middleware(SlowAPIMiddleware)

# CORS middleware to allow requests from React frontend
import os
allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000,https://harsoor-architects.vercel.app").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

# Include routers
app.include_router(contact.router, prefix="/api", tags=["contact"])
app.include_router(careers.router, prefix="/api", tags=["careers"])

@app.get("/")
async def root():
    return {"message": "Harsoor Architects API"}

@app.get("/health")
async def health_check():
    """Health check endpoint for monitoring"""
    return {"status": "healthy", "timestamp": "2025-09-24T18:23:34.549Z"}

# Vercel serverless handler
app = app  # Export the app for Vercel