from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

def test_chat_returns_followups_and_safety():
    response = client.post("/api/chat", json={"question": "నా వరి ఆకులపై మచ్చలు", "language": "te"})
    assert response.status_code == 200
    body = response.json()
    assert body["category"] == "crop_health"
    assert body["followups"]
    assert body["simulated"] is True
    assert "pesticide" in body["safety_note"]

def test_demo_endpoints_are_labelled():
    assert client.get("/api/weather").json()["status"] == "SIMULATED"
    assert client.get("/api/market").json()["status"] == "SIMULATED"
    assert client.get("/api/schemes").json()["status"] == "VERIFY OFFICIALLY"

def test_empty_question_rejected():
    response = client.post("/api/chat", json={"question": "", "language": "en"})
    assert response.status_code == 422
