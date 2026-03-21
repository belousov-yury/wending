// Vercel Serverless Function for handling RSVP submissions
// Using Node.js runtime for compatibility
const submissions = [];

export default async function handler(request, response) {
  if (request.method === 'OPTIONS') {
    return response.status(200).json({ ok: true });
  }

  const { method, query, body, url } = request;

  if (method === 'GET' && url.includes('/api/health')) {
    return response.status(200).json({ ok: true });
  }

  if (method === 'POST' && url.includes('/api/rsvp')) {
    const { fullName, contact, guestsCount, willAttend, dietaryNotes, message } = body;

    const fullNameTrimmed = typeof fullName === 'string' ? fullName.trim() : '';
    const contactTrimmed = typeof contact === 'string' ? contact.trim() : '';
    const parsedGuestsCount = parseGuestsCount(guestsCount);
    const parsedWillAttend = typeof willAttend === 'boolean' ? willAttend : null;
    const finalDietaryNotes =
      typeof dietaryNotes === 'string' && dietaryNotes.trim()
        ? dietaryNotes.trim()
        : undefined;
    const finalMessage =
      typeof message === 'string' && message.trim() ? message.trim() : undefined;

    if (!fullNameTrimmed) return response.status(400).json({ error: 'fullName is required' });
    if (!contactTrimmed) return response.status(400).json({ error: 'contact is required' });
    if (parsedGuestsCount === null) return response.status(400).json({ error: 'guestsCount must be a number from 1 to 20' });
    if (parsedWillAttend === null) return response.status(400).json({ error: 'willAttend must be boolean' });

    const id = `rsvp_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    const submission = {
      id,
      receivedAt: new Date().toISOString(),
      fullName: fullNameTrimmed,
      contact: contactTrimmed,
      guestsCount: parsedGuestsCount,
      willAttend: parsedWillAttend,
      dietaryNotes: finalDietaryNotes,
      message: finalMessage,
    };
    submissions.push(submission);
    
    return response.status(200).json({ ok: true, id, receivedAt: submission.receivedAt });
  }

  if (method === 'GET' && url.includes('/api/admin/rsvp')) {
    const offsetRaw = Number(query.offset ?? 0);
    const limitRaw = Number(query.limit ?? 200);

    const offset = Number.isFinite(offsetRaw) && offsetRaw >= 0 ? Math.floor(offsetRaw) : 0;
    const limit =
      Number.isFinite(limitRaw) && limitRaw >= 1 && limitRaw <= 200 ? Math.floor(limitRaw) : 200;

    const sorted = [...submissions].sort((a, b) => (a.receivedAt < b.receivedAt ? 1 : -1));
    const items = sorted.slice(offset, offset + limit);
    return response.status(200).json({
      items,
      total: sorted.length,
      offset,
      limit,
    });
  }

  if (method === 'GET' && url.includes('/api/admin/rsvp/')) {
    const pathParts = url.split('/');
    const id = pathParts[pathParts.length - 1];
    const item = submissions.find((s) => s.id === id);
    if (!item) return response.status(404).json({ error: 'Not found' });
    return response.status(200).json(item);
  }

  return response.status(404).json({ error: 'Not found' });
}

function parseGuestsCount(n) {
  const value = Number(n);
  if (!Number.isFinite(value)) return null;
  if (value < 1 || value > 20) return null;
  return value;
}

export const config = {
  runtime: 'nodejs18.x',
};