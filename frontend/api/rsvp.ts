import { NextApiRequest, NextApiResponse } from 'next';

// In-memory storage (for demo purposes - use a database in production)
let rsvpSubmissions: any[] = [];

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'OPTIONS') {
    return res.status(200).json({ ok: true });
  }

  if (req.method === 'GET' && req.url?.endsWith('/api/health')) {
    return res.status(200).json({ ok: true });
  }

  if (req.method === 'POST' && req.url?.endsWith('/api/rsvp')) {
    const body = req.body || {};

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const contact = typeof body.contact === 'string' ? body.contact.trim() : '';
    const guestsCount = parseGuestsCount(body.guestsCount);
    const willAttend = typeof body.willAttend === 'boolean' ? body.willAttend : null;
    const dietaryNotes =
      typeof body.dietaryNotes === 'string' && body.dietaryNotes.trim()
        ? body.dietaryNotes.trim()
        : undefined;
    const message =
      typeof body.message === 'string' && body.message.trim() ? body.message.trim() : undefined;

    if (!fullName) return res.status(400).json({ error: 'fullName is required' });
    if (!contact) return res.status(400).json({ error: 'contact is required' });
    if (guestsCount === null) return res.status(400).json({ error: 'guestsCount must be a number from 1 to 20' });
    if (willAttend === null) return res.status(400).json({ error: 'willAttend must be boolean' });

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
    
    return res.status(200).json({ ok: true, id, receivedAt: submission.receivedAt });
  }

  if (req.method === 'GET' && req.url?.endsWith('/api/admin/rsvp')) {
    const url = new URL(`http://localhost${req.url}`);
    const offsetRaw = Number(url.searchParams.get('offset') ?? 0);
    const limitRaw = Number(url.searchParams.get('limit') ?? 200);

    const offset = Number.isFinite(offsetRaw) && offsetRaw >= 0 ? Math.floor(offsetRaw) : 0;
    const limit =
      Number.isFinite(limitRaw) && limitRaw >= 1 && limitRaw <= 200 ? Math.floor(limitRaw) : 200;

    const sorted = [...rsvpSubmissions].sort((a, b) => (a.receivedAt < b.receivedAt ? 1 : -1));
    const items = sorted.slice(offset, offset + limit);
    return res.status(200).json({
      items,
      total: sorted.length,
      offset,
      limit,
    });
  }

  if (req.method === 'GET' && req.url?.includes('/api/admin/rsvp/')) {
    const id = req.url.split('/').pop();
    const item = rsvpSubmissions.find((s) => s.id === id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.status(200).json(item);
  }

  return res.status(404).json({ error: 'Not found' });
}

function parseGuestsCount(n: any) {
  const value = Number(n);
  if (!Number.isFinite(value)) return null;
  if (value < 1 || value > 20) return null;
  return value;
}