// A string of lights hanging under the header (Christmas season only).
export default function Lights({ count = 48 }: { count?: number }) {
  return (
    <div className="xmas-only flex lights" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => <span key={i} className="bulb" />)}
    </div>
  )
}
