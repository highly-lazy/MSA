import { COMPANY, PLACEHOLDERS } from '@/lib/site'
import Ph from './Ph'

// Authority, insurance, safety — the things a broker checks before tendering.
export default function TrustStrip() {
  const items: [string, React.ReactNode][] = [
    ['USDOT', <a key="d" href={COMPANY.saferUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-signal">{COMPANY.usdot} ↗</a>],
    ['MC', COMPANY.mc],
    ['Auto liability', <Ph key="a" v={PLACEHOLDERS.INSURANCE_AUTO} />],
    ['Cargo', <Ph key="c" v={PLACEHOLDERS.INSURANCE_CARGO} />],
    ['Safety record', <a key="s" href={COMPANY.saferUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-signal">Public on FMCSA SAFER ↗</a>],
  ]
  return (
    <section aria-label="Authority and insurance" className="on-dark bg-asphalt-2 text-paper">
      <dl className="wrap grid grid-cols-2 gap-px md:grid-cols-5">
        {items.map(([k, v]) => (
          <div key={k} className="trust-cell border-l border-rule-dark py-6 pl-4 first:border-l-0 md:first:pl-0">
            <dt className="label text-concrete-light">{k}</dt>
            <dd className="mt-1 font-mono text-lg">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
