from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv

load_dotenv()

from simulation import SimulationEngine

app = FastAPI(title="Rivalry Simulation API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SimulationRequest(BaseModel):
    price_change_percent: float = Field(..., ge=-20, le=30)


class SimulationResponse(BaseModel):
    timeline: list
    competitor_reasoning: str
    competitor_action: str
    competitor_magnitude: float
    confidence_score: int
    final_market_share: float
    initial_market_share: float
    verdict: str


@app.post("/api/simulate", response_model=SimulationResponse)
async def run_simulation(request: SimulationRequest):
    try:
        engine = SimulationEngine(request.price_change_percent)
        result = engine.run()
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/health")
async def health_check():
    return {"status": "ok"}
