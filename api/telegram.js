/**
 * Vercel Serverless Function: /api/telegram
 * Securely relays lead notifications to Telegram using server-only env vars:
 *   TELEGRAM_BOT_TOKEN
 *   TELEGRAM_CHAT_ID
 */

const rateLimitMap = new Map();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 10;

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now - entry.start > RATE_WINDOW_MS) {
    rateLimitMap.set(ip, { start: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
}

function esc(s) {
  return s
    ? String(s)
        .slice(0, 500)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
    : 'Not specified';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const clientIp =
    (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({ ok: false, error: 'Too many requests' });
  }

  const rawLength = Number(req.headers['content-length'] || 0);
  if (rawLength > 16_384) {
    return res.status(413).json({ ok: false, error: 'Payload too large' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return res.status(200).json({ ok: false, skipped: true });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const cleanPhone = phone.replace(/\D/g, '');

  if (!name || cleanPhone.length < 7 || cleanPhone.length > 15) {
    return res.status(400).json({ ok: false, error: 'Invalid name or phone' });
  }

  const waPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

  const text =
    `🏰 <b>CHITTORGARH TOURISM</b> 🏰\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `🔥 <b>New Lead — visitchittorgarh.in</b>\n\n` +
    `🛡️ <b>Service:</b> <code>${esc(body.pillarTitle || body.category || 'General Inquiry')}</code>\n` +
    `📅 <b>Dates:</b> <code>${esc(body.date || body.startDate || 'N/A')} → ${esc(body.endDate || 'N/A')}</code>\n` +
    `👥 <b>Travelers:</b> <code>${esc(body.travelers || body.travelerCount || 'N/A')}</code>\n\n` +
    `<b>👤 Guest Details:</b>\n` +
    `• <b>Name:</b> ${esc(name)}\n` +
    `• <b>Phone:</b> <code>${esc(phone)}</code>\n` +
    `• <b>Email:</b> <code>${esc(body.email)}</code>\n` +
    (body.destination ? `• <b>Destination:</b> ${esc(body.destination)}\n` : '') +
    (body.budget ? `• <b>Budget:</b> ${esc(body.budget)}\n` : '') +
    (body.notes ? `• <b>Notes:</b> ${esc(body.notes)}\n` : '') +
    (body.sourcePage ? `• <b>Source:</b> <code>${esc(body.sourcePage)}</code>\n` : '') +
    (body.timestamp ? `• <b>Time:</b> <code>${esc(body.timestamp)}</code>\n` : '') +
    `━━━━━━━━━━━━━━━━━━━━`;

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        reply_markup: {
          inline_keyboard: [[{ text: '💬 Chat on WhatsApp', url: `https://wa.me/${waPhone}` }]],
        },
      }),
    });

    if (!tgRes.ok) {
      return res.status(502).json({ ok: false, error: 'Upstream relay error' });
    }
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ ok: false, error: 'Relay request failed' });
  }
}

