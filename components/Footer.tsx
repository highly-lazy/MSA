import Link from 'next/link'
import { addressLine, COMPANY, NAV } from '@/lib/site'
import { SERVICES } from '@/lib/services'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="on-dark bg-asphalt pb-24 text-paper md:pb-0">
      <div className="lane lane-xmas lane-move" aria-hidden="true" />
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo className="h-20 w-auto" />
          <p className="mt-6 max-w-xs text-paper/75">
            Asset-based truckload carrier. Dry van, reefer and power only across the {COMPANY.coverage}.
          </p>
          <dl className="manifest mt-8 text-sm">
            <div><dt>USDOT</dt><dd className="font-mono"><a href={COMPANY.saferUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-signal">{COMPANY.usdot} ↗</a></dd></div>
            <div><dt>MC</dt><dd className="font-mono">{COMPANY.mc}</dd></div>
          </dl>
        </div>
        <div className="md:col-span-2">
          <h2 className="label mb-4 text-concrete-light">Services</h2>
          <ul className="space-y-2">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link className="hover:text-signal" href={`/services/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="label mb-4 text-concrete-light">Company</h2>
          <ul className="space-y-2">
            {NAV.filter((n) => n.href !== '/services').map((n) => (
              <li key={n.href}><Link className="hover:text-signal" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <h2 className="label mb-4 text-concrete-light">Reach dispatch</h2>
          <a href={COMPANY.phoneHref} className="block font-display text-4xl font-extrabold transition-colors hover:text-signal">{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`} className="mt-2 block text-sm hover:text-signal">{COMPANY.email}</a>
          <address className="mt-6 grid gap-4 text-sm not-italic text-paper/80">
            <p><span className="label block text-concrete-light">Office</span>{addressLine(COMPANY.office)}</p>
            <p>
              <span className="label block text-concrete-light">Yard</span>
              {addressLine(COMPANY.yard)}
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-rule-dark">
        <div className="wrap flex flex-col gap-3 py-6 text-sm text-concrete-light md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} {COMPANY.name}<span className="xmas-only text-signal"> · Happy holidays</span></span>
          <span className="flex gap-6">
            <Link href="/privacy" className="hover:text-signal">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-signal">SMS Terms &amp; Conditions</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
