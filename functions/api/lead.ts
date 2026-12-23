// Receives the website lead form and passes it to one automation, which saves
// the lead in GHL and tells the office.
//
// OFF BY DEFAULT: nothing is passed on until LEAD_WEBHOOK_URL is set as an
// encrypted secret in Cloudflare Pages. Without it, the lead is checked and
// handed back to the page, and nothing is saved, emailed or texted.
interface Env {
  LEAD_WEBHOOK_URL?: string;
}

const MAX_BYTES = 20_000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const text = (value: unknown, max = 200) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

const usPhone = (value: unknown) => {
  const digits = text(value, 40).replace(/\D/g, '');
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  return '';
};

export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false, error: 'origin' }, 403);

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return json({ ok: false, error: 'size' }, 413);

  let input: any;
  try {
    input = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: 'format' }, 400);
  }
  if (!input || typeof input !== 'object') return json({ ok: false, error: 'format' }, 400);

  // Real visitors never see this field. Answer as normal so bots learn nothing.
  if (text(input.extraNote)) return json({ ok: true, saved: false });

  const phone = usPhone(input.contact?.phone);
  const email = text(input.contact?.email).toLowerCase();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : '';
  const firstName = text(input.contact?.firstName, 80);
  if (!firstName || (!phone && !validEmail)) return json({ ok: false, error: 'contact' }, 422);

  const consent = input.textConsent ?? {};
  const agreed = consent.termsAndPrivacy === true && Boolean(phone);
  const receivedAt = new Date().toISOString();

  const lead = {
    leadId: crypto.randomUUID(),
    business: 'Bloom Exteriors',
    form: text(input.form, 60),
    receivedAt,
    submittedFrom: text(input.submittedFrom, 300),
    contact: {
      firstName,
      lastName: text(input.contact?.lastName, 80),
      phone,
      email: validEmail,
      address: text(input.contact?.address, 300),
    },
    request: { service: text(input.request?.service, 80), message: text(input.request?.message, 3000) },
    source: {
      landingPage: text(input.source?.landingPage, 500),
      referrer: text(input.source?.referrer, 500),
      utm_source: text(input.source?.utm_source),
      utm_medium: text(input.source?.utm_medium),
      utm_campaign: text(input.source?.utm_campaign),
      utm_content: text(input.source?.utm_content),
      utm_term: text(input.source?.utm_term),
      gclid: text(input.source?.gclid, 300),
      fbclid: text(input.source?.fbclid, 300),
    },
    // The automation may text only when okToText is true.
    textConsent: {
      okToText: agreed && consent.serviceTexts === true,
      okToMarket: agreed && consent.marketingTexts === true,
      termsAndPrivacy: consent.termsAndPrivacy === true,
      recordedAt: receivedAt,
      wordingVersion: text(consent.wordingVersion, 60),
      wordingShown: {
        service: text(consent.wordingShown?.service, 1000),
        marketing: text(consent.wordingShown?.marketing, 1000),
        terms: text(consent.wordingShown?.terms, 300),
      },
    },
  };

  if (!env.LEAD_WEBHOOK_URL) return json({ ok: true, saved: false, preview: lead });

  try {
    const sent = await fetch(env.LEAD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10_000),
    });
    if (!sent.ok) throw new Error(`status ${sent.status}`);
  } catch (error) {
    // No lead details in the log.
    console.error('Lead not passed on', lead.leadId, String(error));
    return json({ ok: false, error: 'delivery' }, 502);
  }
  return json({ ok: true, saved: true });
}
