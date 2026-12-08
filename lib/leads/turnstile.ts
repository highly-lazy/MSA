// Cloudflare Turnstile server-side check. Skipped (with a warning) when no
// secret is configured, so local development works without keys.
export async function verifyTurnstile(token: string | undefined, ip?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) {
    console.warn('[lead] TURNSTILE_SECRET_KEY not set: spam check skipped')
    return true
  }
  if (!token) return false
  const body = new URLSearchParams({ secret, response: token })
  if (ip) body.set('remoteip', ip)
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(6000),
    })
    const data = (await res.json()) as { success?: boolean }
    return data.success === true
  } catch (e) {
    console.error('[lead] Turnstile verify failed:', (e as Error).message)
    return false
  }
}
