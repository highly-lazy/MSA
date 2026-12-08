'use client'

import { useEffect, useRef } from 'react'

// Fade/slide in on scroll. Without JS (or with reduced motion) content is simply shown.
export default function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  draw,
}: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'section' | 'li' | 'figure'
  /** Draw the lane lines inside (LaneMap) instead of fading. */
  draw?: boolean
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-in')
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-in')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const props = draw ? { className: `draw ${className}` } : { className, 'data-reveal': '' }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <Tag ref={ref as any} {...props}>{children}</Tag>
}
