'use client'

import { useEffect, useRef } from 'react'

// Light snowfall over the hero, only in the Christmas season. Stops when the
// hero scrolls out of view, and never runs with reduced motion.
export default function Snow({ density = 70 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    if (!document.documentElement.classList.contains('xmas')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let raf = 0
    let running = false
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const flakes = Array.from({ length: density }, () => ({ x: 0, y: 0, r: 0, s: 0, d: 0, o: 0 }))
    const reset = (f: (typeof flakes)[number], top = false) => {
      f.x = Math.random() * w
      f.y = top ? -10 : Math.random() * h
      f.r = 0.8 + Math.random() * 2.2
      f.s = 0.25 + f.r * 0.22 // bigger flakes fall faster
      f.d = Math.random() * Math.PI * 2
      f.o = 0.35 + Math.random() * 0.5
    }
    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    flakes.forEach((f) => reset(f))

    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.d += 0.01
        f.y += f.s
        f.x += Math.sin(f.d) * 0.35
        if (f.y > h + 5) reset(f, true)
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(242,239,232,${f.o})`
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    const start = () => { if (!running) { running = true; raf = requestAnimationFrame(tick) } }
    const stop = () => { running = false; cancelAnimationFrame(raf) }

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('resize', resize)
    return () => {
      stop()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('resize', resize)
    }
  }, [density])

  return <canvas ref={ref} aria-hidden="true" className="xmas-only block pointer-events-none absolute inset-0 z-0 h-full w-full" />
}
