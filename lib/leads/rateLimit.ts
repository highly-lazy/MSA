// Simple fixed-window limit per IP. In-memory, so on Vercel it applies per
// server instance — enough to stop a burst from one visitor. For a hard global
// limit put a KV store (e.g. Upstash) behind the same function.
const WINDOW_MS = 10 * 60 * 1000
const MAX = 5
const hits = new Map<string, { count: number; start: number }>()

export function rateLimited(ip: string): boolean {
  const now = Date.now()
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v.start > WINDOW_MS) hits.delete(k)
  const h = hits.get(ip)
  if (!h || now - h.start > WINDOW_MS) {
    hits.set(ip, { count: 1, start: now })
    return false
  }
  h.count++
  return h.count > MAX
}
