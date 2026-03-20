const submissions = [];

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET,POST,OPTIONS",
      "access-control-allow-headers": "Content-Type, Authorization",
    },
    body: JSON.stringify(body),
  };
}

function parseGuestsCount(n) {
  const value = Number(n);
  if (!Number.isFinite(value)) return null;
  if (value < 1 || value > 20) return null;
  return value;
}

const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return json(200, { ok: true });
  }

  const path = event.path || "";
  const method = event.httpMethod || "GET";

  if (method === "GET" && path.endsWith("/api/health")) {
    return json(200, { ok: true });
  }

  if (method === "POST" && path.endsWith("/api/rsvp")) {
    const body = event.body ? JSON.parse(event.body) : {};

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

    if (!fullName) return json(400, { error: "fullName is required" });
    if (!contact) return json(400, { error: "contact is required" });
    if (guestsCount === null) return json(400, { error: "guestsCount must be a number from 1 to 20" });
    if (willAttend === null) return json(400, { error: "willAttend must be boolean" });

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
    submissions.push(submission);
    return json(200, { ok: true, id, receivedAt: submission.receivedAt });
  }

  if (method === "GET" && path.endsWith("/api/admin/rsvp")) {
    const params = new URLSearchParams(event.queryStringParameters || {});
    const offsetRaw = Number(params.get("offset") ?? 0);
    const limitRaw = Number(params.get("limit") ?? 200);

    const offset = Number.isFinite(offsetRaw) && offsetRaw >= 0 ? Math.floor(offsetRaw) : 0;
    const limit =
      Number.isFinite(limitRaw) && limitRaw >= 1 && limitRaw <= 200 ? Math.floor(limitRaw) : 200;

    const sorted = [...submissions].sort((a, b) => (a.receivedAt < b.receivedAt ? 1 : -1));
    const items = sorted.slice(offset, offset + limit);
    return json(200, {
      items,
      total: sorted.length,
      offset,
      limit,
    });
  }

  if (method === "GET" && path.includes("/api/admin/rsvp/")) {
    const id = path.split("/").pop();
    const item = submissions.find((s) => s.id === id);
    if (!item) return json(404, { error: "Not found" });
    return json(200, item);
  }

  return json(404, { error: "Not found" });
};

module.exports = { handler };

