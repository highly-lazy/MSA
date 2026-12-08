'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string
      reset: (id?: string) => void
      remove: (id: string) => void
    }
    onTurnstileLoad?: () => void
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad'

let loader: Promise<void> | null = null
function loadScript() {
  if (window.turnstile) return Promise.resolve()
  loader ??= new Promise<void>((resolve) => {
    window.onTurnstileLoad = () => resolve()
    const s = document.createElement('script')
    s.src = SRC
    s.async = true
    s.defer = true
    document.head.appendChild(s)
  })
  return loader
}

// Cloudflare Turnstile. Renders nothing when no site key is configured.
export default function Turnstile({ onToken, resetKey }: { onToken: (t: string) => void; resetKey: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const idRef = useRef<string | null>(null)
  const cb = useRef(onToken)
  cb.current = onToken

  useEffect(() => {
    if (!SITE_KEY) return
    let cancelled = false
    loadScript().then(() => {
      if (cancelled || !ref.current || !window.turnstile) return
      idRef.current = window.turnstile.render(ref.current, {
        sitekey: SITE_KEY,
        theme: 'light',
        callback: (t: string) => cb.current(t),
        'expired-callback': () => cb.current(''),
        'error-callback': () => cb.current(''),
      })
    })
    return () => {
      cancelled = true
      if (idRef.current && window.turnstile) window.turnstile.remove(idRef.current)
      idRef.current = null
    }
  }, [])

  // Tokens are single-use: get a fresh one after a failed submit.
  useEffect(() => {
    if (resetKey && idRef.current) window.turnstile?.reset(idRef.current)
  }, [resetKey])

  if (!SITE_KEY) return null
  return <div ref={ref} className="min-h-[65px]" />
}
