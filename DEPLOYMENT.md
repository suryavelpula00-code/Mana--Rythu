# Installation and deployment

## Docker
From repository root run `docker compose up --build`, then open `http://localhost:8080`.
The frontend container listens on port 80 internally and exposes host port 8080. FastAPI listens
on port 8000 internally. Data volume is persisted as `mana_data`.

## Local development
Start FastAPI from `backend` on port 8000 and Vite from `frontend` on port 5173. Vite proxies
`/api` requests to the backend.

## Android
Follow the Capacitor commands in the README. Build the web assets first. Android Studio and an
Android SDK are required to create an APK. For a real phone, configure the backend URL to a host
reachable from that phone; localhost on the phone is not the developer computer.

## Production notes
Use HTTPS, a managed database, secrets manager, authenticated APIs, backups, monitoring, rate
limits, dependency scanning and a privacy notice. Configure allowed origins narrowly. Add
verified official data integrations and data timestamps before launch.
