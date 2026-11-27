from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from .knowledge import DEMO_WEATHER, DEMO_MARKET, DEMO_SCHEMES, build_answer

app = FastAPI(title="Mana Rythu API", version="0.1.0",
              description="Telugu-first agricultural assistant demo API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:8080"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    language: str = Field(default="te", pattern="^(te|en)$")

@app.get("/api/health")
def health():
    return {"status": "ok", "service": "mana-rythu-api", "data_mode": "demo"}

@app.post("/api/chat")
def chat(payload: ChatRequest):
    return build_answer(payload.question, payload.language)

@app.get("/api/weather")
def weather():
    return {"status": "SIMULATED", "items": DEMO_WEATHER}

@app.get("/api/market")
def market():
    return {"status": "SIMULATED", "items": DEMO_MARKET}

@app.get("/api/schemes")
def schemes():
    return {"status": "VERIFY OFFICIALLY", "items": DEMO_SCHEMES}

@app.get("/api/guidance")
def guidance():
    return {
        "status": "OFFLINE DEMO CONTENT",
        "items": [
            {"title": "Field scouting", "body": "Walk through the field in a W pattern and inspect several plants, not just one."},
            {"title": "Soil testing", "body": "Use a soil test and local recommendations before choosing fertilizer quantities."},
            {"title": "Photo evidence", "body": "Photograph the whole plant, close-up symptoms and field pattern in natural light."}
        ]
    }
