import { COMPANY } from '@/lib/site'
import Logo from './Logo'

// Drawn panels for page heroes that should not repeat a truck photo.

/** The carrier packet a broker's setup team asks for: three sheets on a desk. */
export function CarrierPacket() {
  const sheets = [
    { title: 'Form W-9', rows: [['Name', COMPANY.name], ['Taxpayer ID', 'Provided on request']] },
    { title: 'Certificate of Insurance', rows: [['Insured', COMPANY.name], ['Certificate holder', 'Your company']] },
    { title: 'Operating Authority', rows: [['USDOT', COMPANY.usdot], ['MC', COMPANY.mc]] },
  ]
  return (
    <div role="img" aria-label="Carrier packet: W-9, certificate of insurance and operating authority" className="relative h-full overflow-hidden bg-asphalt-2">
      <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_30%_20%,#2a4c8f,transparent_60%)]" />
      <div className="absolute inset-0 grid place-items-center p-8">
        <div className="relative h-[19rem] w-[15rem] sm:h-[22rem] sm:w-[17rem]">
          {sheets.map((s, i) => (
            <div
              key={s.title}
              className="absolute inset-0 flex flex-col bg-white p-5 text-asphalt shadow-[0_20px_40px_rgb(0_0_0/0.35)]"
              style={{ transform: `translate(${(i - 1) * 26}px, ${(i - 1) * 18}px) rotate(${(i - 1) * 4}deg)` }}
            >
              <div className="flex items-start justify-between gap-2 border-b-2 border-asphalt pb-2">
                <span className="font-display text-xl font-extrabold uppercase leading-none">{s.title}</span>
                {i === 2 && <Logo className="h-8 w-auto" />}
              </div>
              <dl className="mt-3 space-y-2 text-[0.7rem]">
                {s.rows.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-semibold uppercase tracking-wide text-concrete-dark">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 space-y-2" aria-hidden="true">
                {[90, 75, 82, 60, 70].map((w, j) => <div key={j} className="h-1.5 bg-paper-2" style={{ width: `${w}%` }} />)}
              </div>
              {i === 2 && (
                <span className="mt-auto self-end -rotate-6 border-2 border-brand px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-brand">
                  Available on request
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** The MSA shield on a navy plate with the two locations under it. */
export function LogoPlate() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-6 overflow-hidden bg-asphalt-2 p-10">
      <div className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_50%_40%,#2a4c8f,transparent_65%)]" />
      <Logo className="relative h-auto w-full max-w-[22rem]" />
      <p className="relative text-center text-sm text-concrete-light">Office: Jamison, PA · Yard: Fairless Hills, PA</p>
    </div>
  )
}
