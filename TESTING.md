# Testing and verification checklist

## Automated backend tests
Run `cd backend && pip install -r requirements.txt && pytest -q`.
Tests cover health endpoint, chat classification/follow-ups/safety text, demo labels and invalid
empty input. During archive preparation, the backend test suite was executed in the available
Python environment: 4 tests passed. Re-run the commands on your machine and record your own results.

## Frontend build
Run `cd frontend && npm install && npm run build`. Confirm the production bundle is generated.

## Manual test checklist
- [ ] Load home screen at 360px, 390px, tablet and desktop widths.
- [ ] Switch Telugu -> English -> Telugu.
- [ ] Type a Telugu crop-health question and send it.
- [ ] Type an English irrigation question and send it.
- [ ] Check follow-up prompts and edit transcript before sending.
- [ ] Test microphone in a supported browser; verify graceful fallback in unsupported browsers.
- [ ] Test speech playback; verify fallback if unavailable.
- [ ] Select a crop photo; verify preview and non-diagnostic warning.
- [ ] Open weather, market and schemes; verify simulated/official-verification labels.
- [ ] Save an answer, refresh and verify it remains saved.
- [ ] Add farmer profile, refresh and verify local persistence.
- [ ] Disable network and verify offline indicator/fallback messaging.
- [ ] Run Docker Compose and open port 8080; check `/api/health`.
- [ ] Test keyboard focus, contrast, touch target size and screen-reader labels.

## Reporting
Record browser, OS, device, command, date, pass/fail and logs. Do not report an unchecked item as
passed. Voice behavior varies by browser and installed language pack.
