import { COMPANY, isPlaceholder, PLACEHOLDERS, SHOW_PLACEHOLDERS } from '@/lib/site'
import Ph from './Ph'

// Authority, insurance, safety — the things a broker checks before tendering.
export default function TrustStrip() {
  const items: [string, React.ReactNode][] = [
    ['USDOT', <a key="d" href={COMPANY.saferUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-signal">{COMPANY.usdot} ↗</a>],
    ['MC', COMPANY.mc],
    ...(SHOW_PLACEHOLDERS || !isPlaceholder(PLACEHOLDERS.INSURANCE_AUTO)
      ? ([
          ['Auto liability', <Ph key="a" v={PLACEHOLDERS.INSURANCE_AUTO} />],
          ['Cargo', <Ph key="c" v={PLACEHOLDERS.INSURANCE_CARGO} />],
        ] as [string, React.ReactNode][])
      : ([['Insurance', 'Certificate on request']] as [string, React.ReactNode][])),
    ['Safety record', <a key="s" href={COMPANY.saferUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-signal">Public on FMCSA SAFER ↗</a>],
  ]
  return (
    <section aria-label="Authority and insurance" className="on-dark bg-asphalt-2 text-paper">
      <dl className={`wrap grid grid-cols-2 gap-px ${items.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-5'}`}>
        {items.map(([k, v]) => (
          <div key={k} className="trust-cell border-l border-rule-dark py-6 pl-4 odd:border-l-0 odd:pl-0 md:odd:border-l md:odd:pl-4 md:first:border-l-0 md:first:pl-0">
            <dt className="label text-concrete-light">{k}</dt>
            <dd className="mt-1 text-lg font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
