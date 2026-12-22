import { NextRequest, NextResponse } from 'next/server'
import { WILAYAS } from '@/lib/dinari-data'
import { PRIVACY_VERSION } from '@/lib/privacy'
import { WAITLIST_PROFILES, isAlgerianMobile } from '@/lib/waitlist'

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    const raw: unknown = await req.json()
    body = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'invalid' }, { status: 400 })
  }
  // Honeypot: answer as if accepted so bots learn nothing
  if (text(body.website, 200)) return NextResponse.json({ ok: true })

  const name = text(body.name, 120)
  const phone = text(body.phone, 30)
  const wilaya = WILAYAS.find((w) => w.id === Number(body.wilaya))
  const profile = WAITLIST_PROFILES.find((p) => p === body.profile)
  if (name.length < 2 || !isAlgerianMobile(phone) || !wilaya || !profile || body.consent !== true) {
    return NextResponse.json({ error: 'invalid' }, { status: 400 })
  }

  // Unset or failing: the form then records the request with Netlify Forms instead
  const url = process.env.WAITLIST_WEBHOOK_URL?.trim()
  if (!url) return NextResponse.json({ error: 'unavailable' }, { status: 503 })

  const now = new Date().toISOString()
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        submittedAt: now,
        name,
        phone,
        wilaya: `${String(wilaya.id).padStart(2, '0')} ${wilaya.name}`,
        profile,
        activity: text(body.activity, 200),
        instagram: text(body.instagram, 60),
        source: text(body.source, 40) || 'site',
        consentAt: now,
        policy: PRIVACY_VERSION,
      }),
      signal: AbortSignal.timeout(8000),
    })
    // Apps Script answers 200 even on failure, so the body decides
    const result = (await res.json()) as { ok?: boolean }
    if (res.ok && result.ok) return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('waitlist_delivery_failed', err instanceof Error ? err.message : String(err))
  }
  return NextResponse.json({ error: 'unavailable' }, { status: 502 })
}
