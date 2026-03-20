# Wedding Invitation Landing Page

Project split into two folders:
- `frontend` (React + Vite)
- `backend` (Node.js + Express)

## Local setup

### Backend
1. `cd backend`
2. `npm install`
3. `npm run dev` (server starts on `http://localhost:3001`)

### Frontend
1. `cd frontend`
2. Copy `.env.example` to `.env` (optional) and keep:
   - `VITE_API_BASE_URL=http://localhost:3001` (for local Node backend)
3. `npm install`
4. `npm run dev` (Vite starts on a local port, typically `http://localhost:5173`)

## Netlify deployment (frontend + API on Netlify Functions)

This repo is configured for Netlify:
- `netlify.toml` builds `frontend` and publishes `frontend/dist`
- API endpoints are implemented in `netlify/functions/api.js`
- `/api/*` is redirected to the function
- SPA routes are redirected to `/index.html`

### Upload as archive
1. Make sure the project root contains:
   - `frontend/`
   - `netlify/functions/api.js`
   - `netlify.toml`
2. Zip the entire project root and upload/import it in Netlify.
3. In Netlify build settings use defaults from `netlify.toml`.

### Important note
- Netlify Functions in this project store RSVP data in memory (`submissions` array).
- On cold starts/redeploys this memory is reset.
- For production persistence, connect a database (Supabase, Neon, MongoDB Atlas, etc.).

## What it does

- The landing page shows a wedding invitation template-style layout.
- The RSVP form sends a `POST /api/rsvp` request.
- The admin page reads guest data from `GET /api/admin/rsvp`.

dep
