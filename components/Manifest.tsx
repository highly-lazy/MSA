import { isPlaceholder, SHOW_PLACEHOLDERS } from '@/lib/site'
import Ph from './Ph'

export default function Manifest({ rows, className = '' }: { rows: [string, string][]; className?: string }) {
  return (
    <dl className={`manifest ${className}`}>
      {rows.filter(([, v]) => SHOW_PLACEHOLDERS || !isPlaceholder(v)).map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd><Ph v={v} /></dd>
        </div>
      ))}
    </dl>
  )
}
