"""
StockAI ML Service - FastAPI Application
Provides stock prediction endpoints using pre-trained ML models.
"""

import os
import random
import numpy as np
from typing import Dict, Any, Optional
from pydantic import BaseModel
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# Initialize FastAPI app
app = FastAPI(
    title="StockAI ML Service",
    description="AI-powered stock market prediction API",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response models
class PredictionRequest(BaseModel):
    symbol: str

class PredictionResponse(BaseModel):
    symbol: str
    trend: str
    confidence: float
    atr: float
    signal: str
    priceRange: Dict[str, float]

class HealthResponse(BaseModel):
    status: str
    models_loaded: bool
    version: str

# Model paths (for future model loading)
MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")
MODEL_PATHS = {
    "trend": os.path.join(MODEL_DIR, "trend.keras"),
    "momentum": os.path.join(MODEL_DIR, "momentum.keras"),
    "volatility": os.path.join(MODEL_DIR, "vol.keras"),
    "atr": os.path.join(MODEL_DIR, "atr.keras"),
    "meta": os.path.join(MODEL_DIR, "meta.pkl"),
}

# Check if models exist
models_loaded = all(os.path.exists(path) for path in MODEL_PATHS.values())

# Mock prediction generator (used when models are not available)
def generate_mock_prediction(symbol: str) -> Dict[str, Any]:
  

    # Create deterministic predictions based on symbol hash
    symbol_hash = sum(ord(c) for c in symbol)
    random.seed(symbol_hash)
    
    # Generate trend
    trends = ["UP", "DOWN", "NEUTRAL"]
    trend = trends[symbol_hash % 3]
    
    # Generate signal based on trend
    if trend == "UP":
        signals = ["BUY", "HOLD"]
        signal_weights = [0.7, 0.3]
    elif trend == "DOWN":
        signals = ["SELL", "HOLD"]
        signal_weights = [0.7, 0.3]
    else:
        signals = ["HOLD", "BUY", "SELL"]
        signal_weights = [0.6, 0.2, 0.2]
    
    signal = random.choices(signals, weights=signal_weights)[0]
    
    # Generate confidence (60-95%)
    confidence = 60 + (symbol_hash % 36)
    
    # Generate ATR (volatility)
    atr = 5.0 + (symbol_hash % 50)
    
    # Generate price range
    base_price = 100 + (symbol_hash % 4000)
    price_range = {
        "low": round(base_price - atr, 2),
        "high": round(base_price + atr, 2)
    }
    
    return {
    "symbol": symbol,
    "trend": trend,
    "confidence": round(confidence, 1),
    "atr": round(atr, 2),
    "signal": signal,
    "priceRange": price_range
}


def load_models():
    """
    Load pre-trained ML models.
    This is a stub - actual model loading would happen here.
    """
    global models_loaded
    
    if not models_loaded:
        print("Models not found. Using mock prediction generator.")
        print(f"Expected model files in: {MODEL_DIR}")
        return False
    
    # TODO: Load actual TensorFlow models
    # from tensorflow import keras
    # trend_model = keras.models.load_model(MODEL_PATHS["trend"])
    # ... etc
    
    print("ML models loaded successfully!")
    return True

# Routes
@app.get("/", response_model=Dict[str, str])
async def root():
    """Root endpoint - API information"""
    return {
        "service": "StockAI ML Service",
        "version": "1.0.0",
        "status": "running",
        "models_loaded": str(models_loaded)
    }

@app.get("/health", response_model=HealthResponse)
async def health():
    """Health check endpoint"""
    return HealthResponse(
        status="healthy",
        models_loaded=models_loaded,
        version="1.0.0"
    )

@app.post("/predict", response_model=PredictionResponse)
async def predict(request: PredictionRequest):
    """
    Get stock prediction for a given symbol.
    
    - **symbol**: Stock ticker symbol (e.g., RELIANCE.NS, AAPL)
    - Returns: trend, confidence, ATR, signal, and price range
    """
    symbol = request.symbol.upper().strip()
    
    if not symbol:
        raise HTTPException(status_code=400, detail="Symbol is required")
    
    if len(symbol) > 20:
        raise HTTPException(status_code=400, detail="Symbol too long")
    
    # Generate prediction
    if models_loaded:
        # In production, use actual ML models
        # prediction = run_model_inference(symbol)
        prediction = generate_mock_prediction(symbol)
    else:
        # Use mock generator
        prediction = generate_mock_prediction(symbol)
    
    return PredictionResponse(**prediction)

@app.get("/models/status")
async def model_status():
    """Get status of loaded models"""
    return {
        "models_loaded": models_loaded,
        "model_files": {
            name: {
                "exists": os.path.exists(path),
                "path": path
            }
            for name, path in MODEL_PATHS.items()
        }
    }

# Startup event
@app.on_event("startup")
async def startup_event():
    """Initialize on startup"""
    print("""
╔════════════════════════════════════════════════════════╗
║                                                        ║
║           StockAI ML Service Starting                  ║
║                                                        ║
║   Port: 8001                                           ║
║   Models: {}                    ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
    """.format("Loaded    " if models_loaded else "Mock Mode"))
    
    load_models()
    # ================= CHAT =================

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    answer: str

@app.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    # Simple demo response (you can replace with real LLM later)
    return {
        "answer": f"You asked: {req.message}. This is a demo AI response from StockAI."
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
