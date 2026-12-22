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
  photoRatio = '4 / 3',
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
  /** Frame shape of the photo, e.g. '3 / 4' for a portrait shot. Default 4 / 3. */
  photoRatio?: string
  media?: React.ReactNode
  children?: React.ReactNode
  accent?: 'cold'
}) {
  const portrait = photoRatio !== '4 / 3' && Number(photoRatio.split('/')[0]) < Number(photoRatio.split('/')[1])
  const side = media ?? photo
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
        {media && <div className="relative min-h-72 md:col-span-5"><div className="absolute inset-0">{media}</div></div>}
        {!media && photo && (
          // Framed photo, kept inside the page margins and in its own shape.
          <div className="flex items-center justify-center px-5 pb-12 md:col-span-5 md:justify-end md:py-14 md:pl-0 md:pr-10 lg:pr-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))]">
            <Photo
              name={photo}
              alt={photoAlt ?? ''}
              position={photoPos}
              ratio={photoRatio}
              sizes="(min-width: 768px) 40vw, 100vw"
              priority
              className={`w-full ring-1 ring-white/10 ${portrait ? 'max-w-sm' : ''}`}
            />
          </div>
        )}
      </div>
      <div className="lane-xmas lane-move h-1 bg-brand" aria-hidden="true" />
    </section>
  )
}
