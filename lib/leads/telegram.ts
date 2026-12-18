import type { LeadType } from './schema'

// Two ways to route leads (see README):
//  A) a chat per lead type: TELEGRAM_CHAT_SHIPPER / _DRIVER / _GENERAL
//  B) one supergroup with Topics: TELEGRAM_CHAT_ID + TELEGRAM_TOPIC_SHIPPER / _DRIVER / _GENERAL
// B wins when TELEGRAM_CHAT_ID is set.
export function telegramTarget(type: LeadType): { chat_id: string; message_thread_id?: number } | null {
  const env = process.env
  if (env.TELEGRAM_CHAT_ID) {
    const topic = env[`TELEGRAM_TOPIC_${type}`]
    return { chat_id: env.TELEGRAM_CHAT_ID, ...(topic ? { message_thread_id: Number(topic) } : {}) }
  }
  const chat = env[`TELEGRAM_CHAT_${type}`]
  return chat ? { chat_id: chat } : null
}

type Button = { text: string; url: string }

async function sendOnce(text: string, type: LeadType, buttons: Button[]) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const target = telegramTarget(type)
  if (!token || !target) throw new Error(`Telegram not configured for ${type}`)
  const res = await fetch(`${process.env.TELEGRAM_API_BASE || 'https://api.telegram.org'}/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...target,
      text,
      parse_mode: 'HTML',
      link_preview_options: { is_disabled: true },
      ...(buttons.length ? { reply_markup: { inline_keyboard: buttons.map((b) => [b]) } } : {}),
    }),
    signal: AbortSignal.timeout(8000),
  })
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; description?: string }
  if (!res.ok || !data.ok) throw new Error(`Telegram ${res.status}: ${data.description ?? 'unknown error'}`)
}

// One retry, as the brief asks. The retry goes without buttons, so a rejected
// button can never cost a lead. Throws the last error if both attempts fail.
export async function sendToTelegram(text: string, type: LeadType, buttons: Button[] = []) {
  try {
    await sendOnce(text, type, buttons)
  } catch (first) {
    console.error('[lead] Telegram attempt 1 failed:', (first as Error).message)
    await new Promise((r) => setTimeout(r, 600))
    await sendOnce(text, type, [])
  }
}
