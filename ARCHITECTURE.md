# Architecture and technology decisions

## Prototype architecture
- Frontend: React + Vite, responsive web UI.
- Android: Capacitor wrapper path for the same web frontend.
- Backend: Python FastAPI JSON endpoints.
- Persistence: browser localStorage for profile, history and saved guidance; SQLite volume reserved
  in Docker for future server persistence.
- Voice: Web Speech API (SpeechRecognition / SpeechSynthesis) when supported by the browser.
- AI: deterministic safety-first demo response now; optional LLM integration can be added behind
  the backend after evaluation and key management.
- Deployment: Docker Compose, Nginx static hosting and reverse proxy to FastAPI.

## Request flow
Browser / Android WebView -> React UI -> `/api/chat` -> FastAPI classifier and response helper.
Reference panels call `/api/weather`, `/api/market`, `/api/schemes`. All return labelled demo data.

## Alternatives
- Frontend: Flutter or React Native for a fully native mobile experience; PWA/Capacitor is simpler
  for a hackathon and shares code.
- Backend: Node.js/NestJS or Django; FastAPI is lightweight and Python-friendly for future AI.
- Database: PostgreSQL for production; SQLite is enough for a local demo.
- Voice: evaluate Bhashini and other supported Indic-language speech services; browser voice APIs
  are easiest for a keyless prototype but support and accuracy vary.
- AI: hosted LLM or locally hosted open model after Telugu evaluation, retrieval grounding and
  safety testing. Keep model calls server-side.

## Scaling to 50,000 farmers
Move to managed PostgreSQL, object storage for consented crop images, queue-based notifications,
caching, API rate limits, regional language evaluation, monitoring and backup/restore. Add
tenant-aware roles for FPOs/extension officers only after a privacy and access-control design.
