import { NextRequest, NextResponse } from 'next/server'
import { WILAYAS } from '@/lib/dinari-data'
import { PRIVACY_VERSION, RIGHTS_REQUESTS } from '@/lib/privacy'

const WILAYA_MAP = new Map(WILAYAS.map((w) => [w.id, w.name]))

interface ContactLead {
  name: string
  phone: string
  wilayaId: number
  wilayaName: string
  message: string
  request: string
  consentAt: string
  policy: string
  submittedAt: string
  source: 'dinari-showcase'
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function logEvent(
  level: 'info' | 'error',
  event: string,
  details: Record<string, unknown>
): void {
  const line = JSON.stringify({
    level,
    event,
    service: 'dinariweb',
    timestamp: new Date().toISOString(),
    ...details,
  })
  if (level === 'error') {
    console.error(line)
  } else {
    console.info(line)
  }
}

async function sendProviderRequest(
  provider: 'webhook' | 'brevo' | 'resend',
  url: string,
  headers: Record<string, string>,
  payload: unknown
): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    })
    if (res.ok) {
      return true
    }
    logEvent('error', 'contact_delivery_failed', {
      provider,
      status: res.status,
    })
    return false
  } catch (err) {
    logEvent('error', 'contact_delivery_exception', {
      provider,
      message: err instanceof Error ? err.message : String(err),
    })
    return false
  }
}

async function deliverLead(lead: ContactLead): Promise<{ deliveredVia: string[]; failed: boolean }> {
  const deliveredVia: string[] = []

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim()
  const resendKey = process.env.RESEND_API_KEY?.trim()
  const brevoKey = process.env.BREVO_API_KEY?.trim()
  const toEmail = (process.env.CONTACT_TO_EMAIL || 'contact@dinarimob.dz').trim()
  const fromRaw = (process.env.CONTACT_FROM_EMAIL || 'no-reply@dinarimob.dz').trim()

  const summaryText = [
    `New Dinari Website Inquiry`,
    `Name / Store: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Wilaya: ${String(lead.wilayaId).padStart(2, '0')} - ${lead.wilayaName}`,
    `Message: ${lead.message || '(none)'}`,
    `Submitted At: ${lead.submittedAt}`,
    `Data rights request: ${lead.request || '(no)'}`,
    `Consent: yes, ${lead.consentAt}, privacy version ${lead.policy}`,
  ].join('\n')

  const htmlBody = `
    <div style="font-family:Inter,Segoe UI,Arial,sans-serif;max-width:560px;color:#0F172A;">
      <h2 style="color:#001A3B;margin-bottom:12px;">New Dinari Onboarding / Support Request</h2>
      <p><strong>Name / Store:</strong> ${escapeHtml(lead.name)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(lead.phone)}</p>
      <p><strong>Wilaya:</strong> ${String(lead.wilayaId).padStart(2, '0')} — ${escapeHtml(lead.wilayaName)}</p>
      <p><strong>Message:</strong> ${escapeHtml(lead.message || '—')}</p>
      <p><strong>Data rights request:</strong> ${escapeHtml(lead.request || '—')}</p>
      <p><strong>Consent:</strong> ${escapeHtml(lead.consentAt)} (privacy ${escapeHtml(lead.policy)})</p>
      <hr style="border:none;border-top:1px solid #E2E8F0;margin:16px 0;" />
      <p style="font-size:12px;color:#64748B;">Sent from www.dinarimob.dz at ${escapeHtml(lead.submittedAt)}</p>
    </div>
  `

  const deliveries: Array<{
    provider: 'webhook' | 'brevo' | 'resend'
    url: string
    headers: Record<string, string>
    payload: unknown
  }> = []

  if (webhookUrl) {
    deliveries.push({
      provider: 'webhook',
      url: webhookUrl,
      headers: {},
      payload: lead,
    })
  }

  if (brevoKey) {
    deliveries.push({
      provider: 'brevo',
      url: 'https://api.brevo.com/v3/smtp/email',
      headers: { 'api-key': brevoKey },
      payload: {
        sender: {
          name: 'Dinari Website',
          email: fromRaw.includes('<')
            ? fromRaw.split('<')[1].replace('>', '').trim()
            : fromRaw,
        },
        to: [{ email: toEmail, name: 'Dinari Team' }],
        subject: `[Dinari] Contact from ${lead.name} (Wilaya ${String(lead.wilayaId).padStart(2, '0')})`,
        htmlContent: htmlBody,
        textContent: summaryText,
      },
    })
  }

  if (resendKey) {
    deliveries.push({
      provider: 'resend',
      url: 'https://api.resend.com/emails',
      headers: { Authorization: `Bearer ${resendKey}` },
      payload: {
        from: fromRaw,
        to: [toEmail],
        subject: `[Dinari] Contact from ${lead.name} (Wilaya ${String(lead.wilayaId).padStart(2, '0')})`,
        html: htmlBody,
        text: summaryText,
      },
    })
  }

  for (const job of deliveries) {
    const ok = await sendProviderRequest(job.provider, job.url, job.headers, job.payload)
    if (ok) {
      deliveredVia.push(job.provider)
    }
  }

  if (deliveries.length === 0) {
    logEvent('error', 'contact_no_provider', { wilayaId: lead.wilayaId })
  } else {
    logEvent('info', 'contact_lead_delivered', {
      wilayaId: lead.wilayaId,
      deliveredVia,
    })
  }

  return { deliveredVia, failed: deliveredVia.length === 0 }
}

export async function POST(req: NextRequest) {
  try {
    const rawBody: unknown = await req.json()
    const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<string, unknown>
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
    const wilayaId = Number(body.wilaya)
    const message = typeof body.message === 'string' ? body.message.trim() : ''
    const consent = Boolean(body.consent)
    const honeypot = typeof body.website === 'string' ? body.website.trim() : ''

    // Honeypot anti-spam trap: silently succeed to avoid teaching bots
    if (honeypot.length > 0) {
      return NextResponse.json({ ok: true })
    }

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: 'Please enter a valid full name or store name.' },
        { status: 400 }
      )
    }

    const cleanPhone = phone.replace(/[\s.-]/g, '')
    if (!/^(\+?213|0)[5-7]\d{8}$/.test(cleanPhone) && cleanPhone.length < 9) {
      return NextResponse.json(
        { error: 'Please enter a valid Algerian phone number.' },
        { status: 400 }
      )
    }

    const request = RIGHTS_REQUESTS.find((r) => r === body.request) || ''
    // a data rights request does not need a wilaya
    const wilayaName = WILAYA_MAP.get(wilayaId) || (request ? '-' : '')
    if (!wilayaName) {
      return NextResponse.json(
        { error: 'Please select a valid wilaya (1 to 58).' },
        { status: 400 }
      )
    }

    if (!consent) {
      return NextResponse.json(
        { error: 'Please confirm your consent to be contacted by Dinari.' },
        { status: 400 }
      )
    }

    if (message.length > 2000) {
      return NextResponse.json(
        { error: 'Your message is too long (2,000 characters max).' },
        { status: 400 }
      )
    }

    const lead: ContactLead = {
      name,
      phone,
      wilayaId,
      wilayaName,
      message,
      request,
      consentAt: new Date().toISOString(),
      policy: PRIVACY_VERSION,
      submittedAt: new Date().toISOString(),
      source: 'dinari-showcase',
    }

    const { failed } = await deliverLead(lead)
    if (failed) {
      return NextResponse.json(
        { error: 'Unable to route your inquiry right now. Please email contact@dinarimob.dz.' },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    )
  }
}
