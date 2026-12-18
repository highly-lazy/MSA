import { addressLine, COMPANY, SHOW_PLACEHOLDERS } from '@/lib/site'
import Icon from './Icon'
import Ph from './Ph'

export default function Addresses() {
  const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
  return (
    <div className="grid gap-px bg-rule sm:grid-cols-2">
      {[COMPANY.office, COMPANY.yard].map((a) => (
        <address key={a.label} className="bg-paper p-6 not-italic">
          <p className="label text-concrete-dark">{a.label}</p>
          <p className="mt-3 text-lg">
            {a.street.includes('{{') ? (
              SHOW_PLACEHOLDERS && <><Ph v={a.street} /><br /></>
            ) : (
              <>{a.street}<br /></>
            )}
            {a.city}, {a.state} <span className="font-mono">{a.zip}</span>
          </p>
          <a href={maps(addressLine(a))} target="_blank" rel="noopener noreferrer" className="label mt-4 inline-flex items-center gap-2 underline underline-offset-4">
            <Icon name="pin" size={16} /> Directions ↗
          </a>
        </address>
      ))}
    </div>
  )
}
