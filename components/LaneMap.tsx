import Reveal from './Reveal'

// Schematic of coverage from the Fairless Hills yard: origin → regions of the
// lower 48. Not to scale, and not a list of specific lanes.
const ORIGIN = { x: 820, y: 180 }
const DESTS = [
  { code: 'NE', name: 'New England', x: 935, y: 70 },
  { code: 'SE', name: 'Southeast', x: 800, y: 380 },
  { code: 'MW', name: 'Midwest', x: 560, y: 150 },
  { code: 'SC', name: 'South Central', x: 470, y: 380 },
  { code: 'MT', name: 'Mountain', x: 280, y: 190 },
  { code: 'WC', name: 'West Coast', x: 70, y: 250 },
]

const curve = (d: { x: number; y: number }) => {
  const mx = (ORIGIN.x + d.x) / 2
  const my = Math.min(ORIGIN.y, d.y) - 60
  return `M${ORIGIN.x},${ORIGIN.y} Q${mx},${my} ${d.x},${d.y}`
}

export default function LaneMap({ className = '' }: { className?: string }) {
  return (
    <Reveal draw className={className}>
      <figure>
        <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <svg viewBox="0 0 1000 440" className="h-auto w-full min-w-[680px]" role="img" aria-labelledby="lanemap-title">
          <title id="lanemap-title">
            Schematic: trucks run from the Fairless Hills, Pennsylvania yard to every region of the 48 contiguous states
          </title>
          {/* survey grid */}
          <g stroke="#1d3157" strokeWidth="1">
            {Array.from({ length: 11 }, (_, i) => <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2="440" />)}
            {Array.from({ length: 5 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 110} x2="1000" y2={i * 110} />)}
          </g>
          {DESTS.map((d, i) => (
            <g key={d.code}>
              <path
                className="lane-path"
                d={curve(d)}
                fill="none"
                stroke="#5ab8ef"
                strokeWidth="2.5"
                style={{ ['--len' as string]: 1200, transitionDelay: `${i * 120}ms` }}
              />
              <path d={curve(d)} fill="none" stroke="#0b1830" strokeWidth="3" strokeDasharray="14 10" opacity="0.55" />
              <rect x={d.x - 5} y={d.y - 5} width="10" height="10" fill="#f5f6f8" />
              <text x={d.x} y={d.y + 28} textAnchor="middle" fill="#f5f6f8" fontFamily="var(--font-plex-sans), sans-serif" fontWeight="600" fontSize="15" letterSpacing="1.5">
                {d.code}
              </text>
              <text x={d.x} y={d.y + 46} textAnchor="middle" fill="#a7b2c5" fontFamily="var(--font-plex-sans), sans-serif" fontWeight="600" fontSize="11" letterSpacing="1">
                {d.name.toUpperCase()}
              </text>
            </g>
          ))}
          <circle className="ping" cx={ORIGIN.x} cy={ORIGIN.y} r="12" fill="none" stroke="#5ab8ef" strokeWidth="2" />
          <circle cx={ORIGIN.x} cy={ORIGIN.y} r="11" fill="#5ab8ef" />
          <circle cx={ORIGIN.x} cy={ORIGIN.y} r="20" fill="none" stroke="#5ab8ef" strokeWidth="1.5" />
          <text x={ORIGIN.x + 26} y={ORIGIN.y + 44} textAnchor="start" fill="#5ab8ef" fontFamily="var(--font-plex-sans), sans-serif" fontWeight="600" fontSize="14" letterSpacing="1.2">
            <tspan x={ORIGIN.x + 26}>FAIRLESS HILLS</tspan>
            <tspan x={ORIGIN.x + 26} dy="18">PA · YARD</tspan>
          </text>
        </svg>
        </div>
        <figcaption className="label mt-3 text-concrete-light">Schematic · not to scale · coverage: 48 contiguous states<span className="md:hidden"> · scroll ↔</span></figcaption>
      </figure>
    </Reveal>
  )
}
