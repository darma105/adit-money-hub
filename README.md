# Money Hub PWA

Standalone mobile-first Progressive Web App (PWA) frontend for personal finance tracking.

## Architecture
- **Frontend (this repository):** Static HTML/CSS/JS + Web App Manifest + Service Worker hosted via GitHub Pages. Contains zero personal data, zero spreadsheet IDs, and zero credentials.
- **Backend API:** Private Google Apps Script Web App (`doPost` JSON API) protected by an `API_PIN` stored in Apps Script *Script Properties*.
- **Database:** Personal Google Sheets workbook in Google Drive.

## First-Time Setup on Phone
1. Open the GitHub Pages URL in Chrome Android.
2. Enter your Apps Script Web App URL (`/exec`) and your private `API_PIN` (stored locally in browser `localStorage`).
3. Tap Chrome menu -> **Install app** / **Add to Home screen** for full-screen standalone mode.
