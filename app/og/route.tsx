import { ImageResponse } from 'next/og'

// Typographic social card, used until the owner adds public/images/og-image.jpg.
export const dynamic = 'force-static'

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#111315', color: '#f2efe8', padding: 72, fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 6, color: '#a9acae' }}>USDOT 3498597 · MC 1153963</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 0.95 }}>MSA TRANSPORTATION</div>
          <div style={{ fontSize: 44, marginTop: 20, color: '#f2efe8' }}>Dry Van · Reefer · Power Only — 48 states</div>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ width: 70, height: 10, background: '#f5b800' }} />)}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
