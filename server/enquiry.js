/**
 * Contact-form handler: validates an enquiry and emails it to the team through Resend.
 * Platform-neutral: the Vercel function (api/contact.js) and the Vite dev server both call
 * handleEnquiry(); another host only needs a thin wrapper.
 *
 * Environment variables (set on the host; never exposed to the browser):
 *   RESEND_API_KEY      Resend API key (re_...)
 *   CONTACT_TO_EMAIL    Inbox that receives enquiries (comma-separate for several)
 *   CONTACT_FROM_EMAIL  Sender on a domain verified in Resend, e.g. "RRH Digital Solutions <enquiries@rrhdigitalsolutions.com>"
 */
import { enquiryFields, validateEnquiry, serviceLabel } from '../src/lib/enquiry.js';

const RESEND_URL = 'https://api.resend.com/emails';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Strip line breaks from anything used in a header (subject), to prevent header injection.
const oneLine = (s) => String(s).replace(/[\r\n]+/g, ' ').trim();

export function buildEmail(v) {
  const service = serviceLabel(v.service);
  const rows = [
    ['Name', v.name],
    ['Work email', v.email],
    ['Company', v.company],
    ['Phone', v.phone || '—'],
    ['Service of interest', service],
    ['Budget range', v.budget || '—'],
  ];
  const text = `New project enquiry from the RRH Digital Solutions website\n\n${rows.map(([k, val]) => `${k}: ${val}`).join('\n')}\n\nProject description:\n${v.message}\n`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1c1b19;max-width:640px">
  <p style="margin:0 0 4px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#8a5a33">New project enquiry</p>
  <h1 style="margin:0 0 20px;font-family:Georgia,serif;font-weight:normal;font-size:24px">${esc(v.name)} · ${esc(v.company)}</h1>
  <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%">
    ${rows
      .map(
        ([k, val]) =>
          `<tr><td style="padding:8px 16px 8px 0;border-top:1px solid #d8d1c5;color:#625f59;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:8px 0;border-top:1px solid #d8d1c5">${esc(val)}</td></tr>`
      )
      .join('\n    ')}
  </table>
  <p style="margin:24px 0 6px;color:#625f59">Project description</p>
  <div style="white-space:pre-wrap;border-left:2px solid #8a5a33;padding:4px 0 4px 14px">${esc(v.message)}</div>
  <p style="margin:28px 0 0;font-size:12px;color:#625f59">Reply to this email to respond directly to ${esc(v.email)}.</p>
</div>`;
  return { subject: oneLine(`New enquiry: ${service} — ${v.company}`), text, html };
}

/**
 * @param {unknown} body   Parsed JSON request body
 * @param {Record<string,string|undefined>} env
 * @param {typeof fetch} [fetchImpl]
 * @returns {Promise<{ status: number, body: object }>}
 */
export async function handleEnquiry(body, env, fetchImpl = fetch) {
  if (!body || typeof body !== 'object') return { status: 400, body: { ok: false, error: 'Invalid request.' } };

  // Honeypot: real visitors never see or fill this field. Pretend success so bots learn nothing.
  if (String(body.website ?? '').trim()) return { status: 200, body: { ok: true } };

  const v = Object.fromEntries(enquiryFields.map((k) => [k, String(body[k] ?? '').trim()]));
  const errors = validateEnquiry(v);
  if (Object.keys(errors).length) return { status: 400, body: { ok: false, errors } };

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error('[contact] Missing RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL');
    return { status: 503, body: { ok: false, error: 'Enquiries are temporarily unavailable.' } };
  }

  const email = buildEmail(v);
  try {
    const res = await fetchImpl(RESEND_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL.split(',').map((s) => s.trim()).filter(Boolean),
        reply_to: v.email,
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
    });
    if (!res.ok) {
      console.error('[contact] Resend error', res.status, await res.text().catch(() => ''));
      return { status: 502, body: { ok: false, error: 'Your enquiry could not be sent.' } };
    }
    return { status: 200, body: { ok: true } };
  } catch (err) {
    console.error('[contact] Resend request failed', err);
    return { status: 502, body: { ok: false, error: 'Your enquiry could not be sent.' } };
  }
}
