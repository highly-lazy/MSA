import { NextResponse, type NextRequest } from 'next/server'
import { emailLead } from '@/lib/leads/fallback'
import { formatLead, HEADERS, leadId, toPlainText, type LeadContext } from '@/lib/leads/format'
import { rateLimited } from '@/lib/leads/rateLimit'
import { metaSchema, validateLead } from '@/lib/leads/schema'
import { sendToTelegram } from '@/lib/leads/telegram'
import { verifyTurnstile } from '@/lib/leads/turnstile'

export const runtime = 'nodejs'

const decode = (v: string | null) => {
  if (!v) return ''
  try {
    return decodeURIComponent(v)
  } catch {
    return v
  }
}

function context(req: NextRequest, meta: ReturnType<typeof metaSchema.parse>, id: string): LeadContext {
  const h = req.headers
  const ipLocation =
    [decode(h.get('x-vercel-ip-city')), h.get('x-vercel-ip-country-region'), h.get('x-vercel-ip-country')]
      .filter(Boolean)
      .join(', ') || 'unknown (not on Vercel)'
  const ua = h.get('user-agent') || ''
  return {
    id,
    ipLocation,
    pageUrl: meta.pageUrl,
    referrer: meta.referrer,
    utm: { source: meta.utmSource, medium: meta.utmMedium, campaign: meta.utmCampaign },
    device: /Mobi|Android|iPhone|iPad|iPod/i.test(ua) ? 'mobile' : 'desktop',
    time: new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date()),
  }
}

export async function POST(req: NextRequest) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown'

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 })
  }

  const meta = metaSchema.safeParse(body)
  if (!meta.success) return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 })

  // Honeypot filled in: answer like a success so bots learn nothing.
  if (meta.data.website) return NextResponse.json({ ok: true })

  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please call us instead.' },
      { status: 429 },
    )
  }

  const result = validateLead(body)
  if (!result.ok) return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 })

  if (!(await verifyTurnstile(meta.data.turnstileToken, ip))) {
    return NextResponse.json({ ok: false, error: 'Spam check failed. Please try again.' }, { status: 403 })
  }

  const lead = result.lead
  const id = leadId(lead.type)
  const { text, buttons } = formatLead(lead, context(req, meta.data, id))

  try {
    await sendToTelegram(text, lead.type, buttons)
    return NextResponse.json({ ok: true, id })
  } catch (tgError) {
    console.error('[lead] Telegram failed twice, trying email fallback:', (tgError as Error).message)
  }

  try {
    await emailLead(`${HEADERS[lead.type].replace(/^\S+\s/, '')} ${id} (Telegram failed)`, toPlainText(text))
    return NextResponse.json({ ok: true, id })
  } catch (mailError) {
    // Last resort: the lead is in the logs, and the visitor is told to call.
    console.error('[lead] Email fallback failed:', (mailError as Error).message)
    console.error('[lead] LOST LEAD:\n' + toPlainText(text))
    return NextResponse.json(
      { ok: false, error: 'We could not send your request. Please call us.' },
      { status: 502 },
    )
  }
}
