'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { COMPANY, NAV } from '@/lib/site'
import Icon from './Icon'
import Lights from './Lights'
import Logo from './Logo'

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-white text-asphalt shadow-[0_1px_0_rgb(11_24_48/0.04)]">
      {/* Authority line, like the top of a manifest */}
      <div className="on-dark hidden bg-asphalt md:block">
        <div className="wrap flex h-8 items-center justify-between text-xs text-concrete-light">
          <a href={COMPANY.saferUrl} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
            USDOT {COMPANY.usdot} · MC {COMPANY.mc} · Verify on FMCSA SAFER ↗
          </a>
          <span>Office: Jamison, PA · Yard: Fairless Hills, PA</span>
        </div>
      </div>
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-20">
        <Link href="/" aria-label={`${COMPANY.name} — home`} className="shrink-0">
          <Logo priority className="h-11 w-auto md:h-14" />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV.map((n) => {
              const active = pathname === n.href || pathname.startsWith(`${n.href}/`)
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? 'page' : undefined}
                    className={`nav-link font-display text-[1.05rem] font-bold uppercase tracking-wider transition-colors hover:text-signal ${active ? 'text-signal' : ''}`}
                  >
                    {n.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a href={COMPANY.phoneHref} className="hidden text-sm font-semibold hover:text-signal md:inline">
            {COMPANY.phone}
          </a>
          <Link href="/brokers#quote" className="btn btn-signal hidden min-h-11 px-4 text-base sm:inline-flex">
            Get a Quote
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center border border-rule lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
      <Lights />
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="on-dark fixed inset-x-0 top-16 md:top-28 bottom-0 overflow-y-auto bg-asphalt text-paper lg:hidden">
          <ul className="wrap divide-y divide-rule-dark py-4">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block py-4 font-display text-4xl font-extrabold uppercase transition-[padding,color] hover:pl-2 hover:text-signal">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="wrap pb-28 text-sm text-concrete-light">
            <a href={COMPANY.saferUrl} target="_blank" rel="noopener noreferrer">USDOT {COMPANY.usdot} · MC {COMPANY.mc} ↗</a>
          </div>
        </nav>
      )}
    </header>
  )
}
