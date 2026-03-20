# Wedding Invitation Landing Page

Project split into two folders:
- `frontend` (React + Vite)
- `backend` (Node.js + Express)

## Setup

### Backend
1. `cd backend`
2. `npm install`
3. `npm run dev` (server starts on `http://localhost:3001`)

### Frontend
1. `cd frontend`
2. Copy `.env.example` to `.env` (optional) and keep:
   - `VITE_API_BASE_URL=http://localhost:3001`
3. `npm install`
4. `npm run dev` (Vite starts on a local port, typically `http://localhost:5173`)

## What it does

- The landing page shows a wedding invitation template-style layout.
- The RSVP form sends a `POST /api/rsvp` request to the backend and displays success/error messages.

