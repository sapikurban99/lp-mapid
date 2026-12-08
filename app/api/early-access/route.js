// Early access signup.
// If EARLY_ACCESS_WEBHOOK_URL is set, the lead is forwarded there as JSON
// (works with n8n, Lark, Google Apps Script / Sheets, Zapier, Make).
// If it is not set, the lead is only written to the server log.
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;
const USE_CASES = new Set(['', 'agent', 'mcp', 'console', 'demo', 'geo', 'api']);

const json = (body, status = 200) => NextResponse.json(body, { status });

export async function POST(request) {
  let body;
  try {
    const raw = await request.text();
    if (raw.length > 4000) return json({ ok: false, error: 'Request is too large.' }, 413);
    body = JSON.parse(raw || '{}');
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }

  // Honeypot: real visitors never see or fill this field. Pretend success for bots.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return json({ ok: true });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!email) return json({ ok: false, error: 'Please enter your work email.' }, 400);
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return json({ ok: false, error: 'That email does not look right, for example: name@company.com' }, 400);
  }

  const useCase = typeof body.use === 'string' ? body.use.trim() : '';
  const lead = {
    email,
    use_case: USE_CASES.has(useCase) ? useCase : '',
    page: typeof body.page === 'string' ? body.page.slice(0, 200) : '',
    source: 'mapid-mcp-landing',
    submitted_at: new Date().toISOString(),
    user_agent: (request.headers.get('user-agent') || '').slice(0, 300),
    referer: (request.headers.get('referer') || '').slice(0, 300),
  };

  const webhook = process.env.EARLY_ACCESS_WEBHOOK_URL;
  if (!webhook) {
    console.warn('[early-access] EARLY_ACCESS_WEBHOOK_URL is not set. Lead only logged:', JSON.stringify(lead));
    return json({ ok: true });
  }

  try {
    const headers = { 'Content-Type': 'application/json' };
    if (process.env.EARLY_ACCESS_WEBHOOK_TOKEN) {
      headers.Authorization = `Bearer ${process.env.EARLY_ACCESS_WEBHOOK_TOKEN}`;
    }
    const res = await fetch(webhook, {
      method: 'POST',
      headers,
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  } catch (err) {
    console.error('[early-access] webhook failed:', err.message);
    return json({ ok: false, error: 'We could not save your signup. Please try again in a moment.' }, 502);
  }

  return json({ ok: true });
}
