// Email fallback through Resend's REST API (no SDK needed).
export async function emailLead(subject: string, text: string) {
  const key = process.env.RESEND_API_KEY
  const to = process.env.LEAD_FALLBACK_EMAIL
  if (!key || !to) throw new Error('Email fallback not configured (RESEND_API_KEY / LEAD_FALLBACK_EMAIL)')
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || 'MSA Website <onboarding@resend.dev>',
      to: to.split(',').map((s) => s.trim()),
      subject,
      text,
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text().catch(() => '')}`)
}
