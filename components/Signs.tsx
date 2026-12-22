// Brand graphics in the highway-sign language of the site. They stand in for
// photos that have not been supplied yet (see <Photo fallback>) — drawn, not
// stock or AI imagery.

const ROAD = (
  <>
    {/* asphalt texture + lane dashes */}
    <rect width="400" height="500" fill="#1b1e21" />
    <path d="M0 500 L170 250 L230 250 L400 500 Z" fill="#24282c" />
    {Array.from({ length: 6 }, (_, i) => {
      const t = i / 6
      const y = 260 + t * t * 260
      const w = 2 + t * 9
      return <rect key={i} x={200 - w / 2} y={y} width={w} height={8 + t * 30} fill="#f5b800" opacity={0.85} />
    })}
  </>
)

/** Yellow diamond warning sign: NOW HIRING / CDL-A DRIVERS. */
export function HiringSign({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Road sign: Now hiring CDL-A drivers" className={`h-full w-full ${className}`}>
      {ROAD}
      {/* post */}
      <rect x="194" y="300" width="12" height="200" fill="#5c5f61" />
      <rect x="194" y="300" width="4" height="200" fill="#8a8d8f" />
      {/* diamond */}
      <g transform="translate(200 175) rotate(45)">
        <rect x="-118" y="-118" width="236" height="236" rx="16" fill="#111315" />
        <rect x="-110" y="-110" width="220" height="220" rx="12" fill="#f5b800" />
        <rect x="-100" y="-100" width="200" height="200" rx="9" fill="none" stroke="#111315" strokeWidth="5" />
      </g>
      <g fill="#111315" textAnchor="middle" fontFamily="var(--font-display), 'Arial Narrow', sans-serif" fontWeight="800">
        <text x="200" y="150" fontSize="40" letterSpacing="1">NOW</text>
        <text x="200" y="192" fontSize="40" letterSpacing="1">HIRING</text>
        <text x="200" y="232" fontSize="26" letterSpacing="2">CDL-A</text>
      </g>
      <text x="20" y="485" fill="#a9acae" fontFamily="var(--font-mono), monospace" fontSize="12" letterSpacing="2">MSA · DRIVE FOR US</text>
    </svg>
  )
}

/** Sign used for dedicated lanes wherever a photo would go. */
export function LanesSign() {
  return (
    <GuideSign
      label="Highway sign: contracted lanes out of Fairless Hills, PA and round trips back"
      caption="MSA · DEDICATED LANES"
      rows={[
        { text: 'Contracted lanes', sub: 'LARGE FREIGHT BROKERS', arrow: '→' },
        { text: 'Fairless Hills', sub: 'ROUND TRIPS HOME', arrow: '←' },
      ]}
    />
  )
}

/** Green interstate guide sign with up to three destinations. */
export function GuideSign({
  rows,
  caption,
  label,
}: {
  rows: { text: string; sub?: string; arrow: '↑' | '↗' | '→' | '←' | '↖' }[]
  caption?: string
  label: string
}) {
  const h = 34 + rows.length * 96
  return (
    <svg viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className="h-full w-full">
      <rect width="600" height="450" fill="#1b1e21" />
      {/* gantry */}
      <rect x="40" y={60 + h} width="14" height={400} fill="#5c5f61" />
      <rect x="546" y={60 + h} width="14" height={400} fill="#5c5f61" />
      <rect x="40" y="36" width="520" height={h + 28} rx="14" fill="#f2efe8" />
      <rect x="48" y="44" width="504" height={h + 12} rx="10" fill="#1f5d3a" />
      <rect x="56" y="52" width="488" height={h - 4} rx="7" fill="none" stroke="#f2efe8" strokeWidth="3" />
      {rows.map((r, i) => {
        const y = 110 + i * 96
        return (
          <g key={r.text} fill="#f2efe8">
            <text x="84" y={y} fontFamily="var(--font-display), 'Arial Narrow', sans-serif" fontWeight="700" fontSize="44">{r.text}</text>
            {r.sub && (
              <text x="86" y={y + 30} fontFamily="var(--font-mono), monospace" fontSize="16" letterSpacing="2" fill="#cfe3d6">{r.sub}</text>
            )}
            <text x="512" y={y + 6} textAnchor="end" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="54">{r.arrow}</text>
            {i < rows.length - 1 && <rect x="76" y={y + 50} width="448" height="2" fill="#f2efe8" opacity="0.35" />}
          </g>
        )
      })}
      {/* lane lines under the gantry */}
      {Array.from({ length: 5 }, (_, i) => (
        <rect key={i} x={110 + i * 95} y="418" width="44" height="6" fill="#f5b800" opacity="0.8" />
      ))}
      {caption && (
        <text x="72" y="446" fill="#a9acae" fontFamily="var(--font-mono), monospace" fontSize="12" letterSpacing="2">{caption}</text>
      )}
    </svg>
  )
}

/** Reefer unit control panel with an LCD set point. Illustrative. */
export function ReeferDisplay() {
  return (
    <svg viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a reefer unit display showing the set point and continuous mode" className="h-full w-full">
      <defs>
        <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3f44" />
          <stop offset="1" stopColor="#24282c" />
        </linearGradient>
        <pattern id="vent" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="6" fill="#1b1e21" />
        </pattern>
      </defs>
      <rect width="600" height="450" fill="url(#steel)" />
      <rect x="0" y="330" width="600" height="120" fill="url(#vent)" opacity="0.7" />
      {/* bezel */}
      <rect x="70" y="60" width="460" height="230" rx="14" fill="#111315" stroke="#5c5f61" strokeWidth="3" />
      {/* LCD */}
      <rect x="96" y="86" width="408" height="150" rx="6" fill="#0f2a33" />
      <rect x="96" y="86" width="408" height="150" rx="6" fill="#5fa8d3" opacity="0.08" />
      <g fontFamily="var(--font-mono), monospace" fill="#5fa8d3">
        <text x="116" y="118" fontSize="16" letterSpacing="3">SETPOINT</text>
        <text x="484" y="118" fontSize="16" letterSpacing="3" textAnchor="end">MODE: CONT</text>
        <text x="300" y="206" fontSize="84" fontWeight="500" textAnchor="middle" letterSpacing="4">34.0°F</text>
        <text x="116" y="226" fontSize="13" letterSpacing="2" opacity="0.8">RETURN 34.6°F</text>
        <text x="484" y="226" fontSize="13" letterSpacing="2" opacity="0.8" textAnchor="end">DISCH 33.8°F</text>
      </g>
      {/* buttons */}
      {['▲', '▼', 'MODE', 'DEF'].map((b, i) => (
        <g key={b}>
          <rect x={120 + i * 96} y="252" width="78" height="24" rx="4" fill="#24282c" stroke="#5c5f61" />
          <text x={159 + i * 96} y="269" textAnchor="middle" fill="#a9acae" fontFamily="var(--font-mono), monospace" fontSize="12" letterSpacing="1">{b}</text>
        </g>
      ))}
      <circle cx="500" cy="264" r="7" fill="#2f8a57" />
      <text x="70" y="318" fill="#a9acae" fontFamily="var(--font-mono), monospace" fontSize="12" letterSpacing="2">ILLUSTRATION · SET POINT FROM YOUR BILL OF LADING</text>
    </svg>
  )
}
