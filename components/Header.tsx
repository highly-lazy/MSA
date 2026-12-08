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
    <header className="sticky top-0 z-40 border-b border-rule-dark bg-asphalt text-paper">
      {/* Authority line, like the top of a manifest */}
      <div className="hidden border-b border-rule-dark md:block">
        <div className="wrap label flex h-8 items-center justify-between text-concrete-light">
          <a href={COMPANY.saferUrl} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
            USDOT {COMPANY.usdot} · MC {COMPANY.mc} — verify on FMCSA SAFER ↗
          </a>
          <span>Office Jamison, PA · Yard Fairless Hills, PA</span>
        </div>
      </div>
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-20">
        <Link href="/" aria-label={`${COMPANY.name} — home`} className="text-paper">
          <Logo />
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
          <a href={COMPANY.phoneHref} className="hidden font-mono text-sm hover:text-signal md:inline">
            {COMPANY.phone}
          </a>
          <Link href="/brokers#quote" className="btn btn-signal hidden min-h-11 px-4 text-base sm:inline-flex">
            Get a Quote
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center border border-rule-dark lg:hidden"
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
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-asphalt lg:hidden">
          <ul className="wrap divide-y divide-rule-dark py-4">
            {NAV.map((n, i) => (
              <li key={n.href}>
                <Link href={n.href} className="flex items-baseline gap-4 py-4 font-display text-4xl font-extrabold uppercase transition-[padding,color] hover:pl-2 hover:text-signal">
                  <span className="label text-signal">0{i + 1}</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="wrap label pb-28 text-concrete-light">
            <a href={COMPANY.saferUrl} target="_blank" rel="noopener noreferrer">USDOT {COMPANY.usdot} · MC {COMPANY.mc} ↗</a>
          </div>
        </nav>
      )}
    </header>
  )
}
