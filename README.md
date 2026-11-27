# Mana Rythu — మీ వ్యవసాయానికి మీ స్వరం

A Telugu-first agricultural assistant prototype for farmers in Andhra Pradesh and Telangana.
The project is designed to run without API keys. Weather, mandi prices, scheme examples and
crop guidance are **demonstration data**, not live or official information.

## Quick start (Docker)

```bash
docker compose up --build
```

Open http://localhost:8080. The API is available at http://localhost:8000 and its interactive
documentation at http://localhost:8000/docs.

## Run locally without Docker

### Backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend (second terminal)
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally http://localhost:5173). The dev server proxies
`/api` to `http://localhost:8000`.

## Android build (optional)

The responsive web app can be wrapped with Capacitor. Install Node.js and Android Studio, then:
```bash
cd frontend
npm install
npm run build
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Mana Rythu" "in.manarythu.app" --web-dir dist
npx cap add android
npx cap sync android
npx cap open android
```
Android Studio is required to build/install the APK. This is an Android-ready wrapper, not a
prebuilt APK. For a device to reach a backend running on your computer, configure the API base
URL to a reachable LAN/host address and ensure both devices share a network.

## Configuration

Copy `.env.example` to `.env` if you want to customize settings. No `.env` file or secret is
required for the demo. The frontend uses `/api` by default. For local development, Vite proxies
that path to the backend. Docker uses the same-origin `/api` route through the frontend container.

## What's included

- Telugu-first interface with English switching.
- Voice input through browser speech recognition when supported; editable transcript.
- Speech playback through browser speech synthesis when supported.
- Crop question categories and follow-up prompts.
- Crop photo upload preview with cautious, non-diagnostic guidance.
- Weather, mandi, schemes and seasonal tips clearly marked as simulated.
- Saved guidance, conversation history and offline fallback using browser local storage.
- Farmer profile stored locally in the browser.
- FastAPI backend with health, chat, and reference-data endpoints.
- Docker Compose, environment template, tests and hackathon documentation.

## Safety and data status

This prototype is not an agronomist, weather station, market-data feed or government portal.
It must not be used as the sole basis for pesticide selection, dosage, diagnosis, irrigation
scheduling, financial decisions or scheme eligibility. Never infer a disease from a photo as a
confirmed diagnosis. For severe or spreading crop damage, consult the local Agriculture Officer,
Krishi Vigyan Kendra (KVK), or qualified agronomist and share clear photos and field history.
Use official department sources to verify current schemes and benefits.

## Testing

Backend tests:
```bash
cd backend
pip install -r requirements.txt
pytest -q
```
Frontend production build:
```bash
cd frontend
npm install
npm run build
```
The `docs/TESTING.md` file contains a manual verification checklist. Actual test results should
be recorded by the person running the commands in their environment.

## Project structure

```text
mana-rythu/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   └── knowledge.py
│   ├── tests/test_api.py
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       └── styles.css
├── docs/
│   ├── PRODUCT.md
│   ├── ARCHITECTURE.md
│   ├── WORKFLOWS.md
│   ├── SAFETY_PRIVACY.md
│   ├── LAUNCH_METRICS.md
│   ├── TESTING.md
│   ├── DEPLOYMENT.md
│   ├── ROADMAP.md
│   ├── HACKATHON_CHECKLIST.md
│   └── PITCH_DECK.md
├── .env.example
├── Dockerfile
└── docker-compose.yml
```
