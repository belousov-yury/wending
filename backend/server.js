const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");

dotenv.config();

const app = express();
app.use(express.json({ limit: "256kb" }));

const port = process.env.PORT ? Number(process.env.PORT) : 3001;
const corsOrigin = process.env.CORS_ORIGIN || "*";

app.use(
  cors({
    origin: corsOrigin,
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

const rsvpSubmissions = [];

const dataDir = path.join(__dirname, "data");
const storeFile = path.join(dataDir, "rsvp.json");
let writeQueue = Promise.resolve();

async function ensureStoreFile() {
  await fs.promises.mkdir(dataDir, { recursive: true });
  try {
    await fs.promises.access(storeFile, fs.constants.F_OK);
  } catch {
    await fs.promises.writeFile(storeFile, "[]", "utf8");
  }
}

async function loadStore() {
  await ensureStoreFile();
  const raw = await fs.promises.readFile(storeFile, "utf8");
  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed)) {
    rsvpSubmissions.push(...parsed);
  }
}

function enqueuePersist() {
  // Serialize writes to avoid corrupting the JSON file.
  writeQueue = writeQueue.then(() =>
    fs.promises.writeFile(storeFile, JSON.stringify(rsvpSubmissions, null, 2), "utf8"),
  );
  console.log(writeQueue)
  return writeQueue;
}

function parseGuestsCount(n) {
  const value = Number(n);
  if (!Number.isFinite(value)) return null;
  if (value < 1 || value > 20) return null;
  return value;
}

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/api/rsvp", async (req, res) => {
  const body = req.body || {};

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const guestsCount = parseGuestsCount(body.guestsCount);
  const willAttend = typeof body.willAttend === "boolean" ? body.willAttend : null;

  const dietaryNotes =
    typeof body.dietaryNotes === "string" && body.dietaryNotes.trim()
      ? body.dietaryNotes.trim()
      : undefined;
      
  const alcoholicNotes =  typeof body.alcoholicNotes === "string" && body.alcoholicNotes.trim()
    ? body.alcoholicNotes.trim()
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
    alcoholicNotes,
    message,
  };

  rsvpSubmissions.push(submission);

  try {
    await enqueuePersist();
  } catch {
    // If persistence fails, still return success for the RSVP request itself.
    // Admin may not see the new entry until persistence recovers.
  }

  return res.json({ ok: true, id, receivedAt: submission.receivedAt });
});

app.get("/api/admin/rsvp", async (req, res) => {
  const offsetRaw = Number(req.query.offset ?? 0);
  const limitRaw = Number(req.query.limit ?? 200);

  const offset = Number.isFinite(offsetRaw) && offsetRaw >= 0 ? Math.floor(offsetRaw) : 0;
  const limit =
    Number.isFinite(limitRaw) && limitRaw >= 1 && limitRaw <= 200 ? Math.floor(limitRaw) : 200;

  // Sort by receivedAt descending (ISO strings compare correctly).
  const sorted = [...rsvpSubmissions].sort((a, b) => (a.receivedAt < b.receivedAt ? 1 : -1));
  const items = sorted.slice(offset, offset + limit);

  res.json({
    items,
    total: sorted.length,
    offset,
    limit,
  });
});

app.get("/api/admin/rsvp/:id", (req, res) => {
  const { id } = req.params;
  const item = rsvpSubmissions.find((s) => s.id === id);
  if (!item) return res.status(404).json({ error: "Not found" });
  return res.json(item);
});

// Basic 404 for unknown routes.
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

loadStore()
  .catch(() => {
    // If the store can't be loaded, the server will still run (empty list).
  })
  .finally(() => {
    app.listen(port, () => {
      // eslint-disable-next-line no-console
      console.log(`Backend listening on http://localhost:${port}`);
    });
  });

