const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json({ limit: "256kb" }));

const port = process.env.PORT ? Number(process.env.PORT) : 3001;
const corsOrigin = process.env.CORS_ORIGIN || "*";

app.use(
  cors({
    origin: corsOrigin,
  }),
);

// In-memory storage (replace with DB later).
const rsvpSubmissions = [];

function parseGuestsCount(n) {
  const value = Number(n);
  if (!Number.isFinite(value)) return null;
  if (value < 1 || value > 20) return null;
  return value;
}

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/api/rsvp", (req, res) => {
  const body = req.body || {};

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const guestsCount = parseGuestsCount(body.guestsCount);
  const willAttend = typeof body.willAttend === "boolean" ? body.willAttend : null;

  const dietaryNotes =
    typeof body.dietaryNotes === "string" && body.dietaryNotes.trim()
      ? body.dietaryNotes.trim()
      : undefined;
  const message =
    typeof body.message === "string" && body.message.trim() ? body.message.trim() : undefined;

  if (!fullName) {
    return res.status(400).json({ error: "fullName is required" });
  }
  if (!contact) {
    return res.status(400).json({ error: "contact is required" });
  }
  if (guestsCount === null) {
    return res.status(400).json({ error: "guestsCount must be a number from 1 to 20" });
  }
  if (willAttend === null) {
    return res.status(400).json({ error: "willAttend must be boolean" });
  }

  const id = `rsvp_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

  const submission = {
    id,
    receivedAt: new Date().toISOString(),
    fullName,
    contact,
    guestsCount,
    willAttend,
    dietaryNotes,
    message,
  };

  rsvpSubmissions.push(submission);
  return res.json({ ok: true, id, receivedAt: submission.receivedAt });
});

// Basic 404 for unknown routes.
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend listening on http://localhost:${port}`);
});

