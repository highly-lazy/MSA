import Link from 'next/link'
import Photo from './Photo'
import Snow from './Snow'

// Inner-page hero: text left; a photo or a drawn panel (media) on the right.
export default function PageHero({
  label,
  crumbs,
  title,
  lede,
  photo,
  photoAlt,
  photoPos,
  media,
  children,
}: {
  /** Kept for older call sites; no longer shown. */
  code?: string
  /** Current page name for the breadcrumb. */
  label: string
  /** Parent pages between Home and this one. */
  crumbs?: { href: string; label: string }[]
  title: React.ReactNode
  lede: React.ReactNode
  photo?: string
  photoAlt?: string
  photoPos?: string
  media?: React.ReactNode
  children?: React.ReactNode
  accent?: 'cold'
}) {
  const side = media ?? (photo ? (
    <Photo name={photo} alt={photoAlt ?? ''} position={photoPos} sizes="(min-width: 768px) 42vw, 100vw" priority className="!absolute inset-0" />
  ) : null)
  return (
    <section className="on-dark relative isolate overflow-hidden bg-asphalt text-paper">
      <Snow density={45} />
      <div className="relative z-[1] grid md:grid-cols-12">
        <div className={`wrap py-14 md:py-24 ${side ? 'md:col-span-7 md:mr-0 md:pr-12' : 'md:col-span-12'}`}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-concrete-light">
              <li><Link href="/" className="hover:text-paper">Home</Link></li>
              {crumbs?.map((c) => (
                <li key={c.href} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  <Link href={c.href} className="hover:text-paper">{c.label}</Link>
                </li>
              ))}
              <li className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <span aria-current="page" className="text-paper">{label}</span>
              </li>
            </ol>
          </nav>
          <h1 className="rise rise-1 mt-5 text-6xl sm:text-7xl lg:text-8xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg text-paper/80">{lede}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {side && <div className="relative min-h-72 md:col-span-5"><div className="absolute inset-0">{side}</div></div>}
      </div>
      <div className="lane-xmas lane-move h-1 bg-brand" aria-hidden="true" />
    </section>
  )
}
