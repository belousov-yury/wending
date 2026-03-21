// api/index.js
export default async function handler(req, res) {
  // Разрешаем CORS (для предварительных OPTIONS-запросов)
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).json({ ok: true });
  }

  // Получаем путь запроса (без query-параметров)
  const url = req.url.split('?')[0];

  // GET /api/health
  if (req.method === 'GET' && url === '/api/health') {
    return res.status(200).json({ ok: true });
  }

  // POST /api/rsvp
  if (req.method === 'POST' && url === '/api/rsvp') {
    // Vercel автоматически парсит JSON-тело, если Content-Type: application/json
    const {
      fullName,
      contact,
      guestsCount,
      willAttend,
      dietaryNotes,
      message
    } = req.body;

    const fullNameTrimmed = typeof fullName === 'string' ? fullName.trim() : '';
    const contactTrimmed = typeof contact === 'string' ? contact.trim() : '';
    const parsedGuestsCount = parseGuestsCount(guestsCount);
    const parsedWillAttend = typeof willAttend === 'boolean' ? willAttend : null;
    const finalDietaryNotes = dietaryNotes?.trim() || undefined;
    const finalMessage = message?.trim() || undefined;

    if (!fullNameTrimmed) {
      return res.status(400).json({ error: 'fullName is required' });
    }
    if (!contactTrimmed) {
      return res.status(400).json({ error: 'contact is required' });
    }
    if (parsedGuestsCount === null) {
      return res.status(400).json({ error: 'guestsCount must be a number from 1 to 20' });
    }
    if (parsedWillAttend === null) {
      return res.status(400).json({ error: 'willAttend must be boolean' });
    }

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
    // Временно храним в памяти (при перезапуске функции данные сбрасываются)
    // Для продакшена используйте базу данных
    if (!global._rsvpSubmissions) global._rsvpSubmissions = [];
    global._rsvpSubmissions.push(submission);

    return res.status(200).json({
      ok: true,
      id,
      receivedAt: submission.receivedAt,
    });
  }

  // GET /api/admin/rsvp
  if (req.method === 'GET' && url === '/api/admin/rsvp') {
    const submissions = global._rsvpSubmissions || [];
    const offset = Math.max(0, parseInt(req.query.offset) || 0);
    const limit = Math.min(200, parseInt(req.query.limit) || 200);
    const sorted = [...submissions].sort((a, b) =>
      a.receivedAt < b.receivedAt ? 1 : -1
    );
    const items = sorted.slice(offset, offset + limit);
    return res.status(200).json({
      items,
      total: sorted.length,
      offset,
      limit,
    });
  }

  // GET /api/admin/rsvp/:id
  if (req.method === 'GET' && url.startsWith('/api/admin/rsvp/')) {
    const id = url.split('/').pop();
    const submission = (global._rsvpSubmissions || []).find((s) => s.id === id);
    if (!submission) return res.status(404).json({ error: 'Not found' });
    return res.status(200).json(submission);
  }

  // Если ни один маршрут не подошёл
  return res.status(404).json({ error: 'Not found' });
}

function parseGuestsCount(n) {
  const value = Number(n);
  if (!Number.isFinite(value)) return null;
  if (value < 1 || value > 20) return null;
  return value;
}

export const config = {
  runtime: 'nodejs',
};