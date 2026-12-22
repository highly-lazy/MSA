import Link from 'next/link'
import HeroMedia from './HeroMedia'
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
  photoTag,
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
  /** Short caption on the photo. */
  photoTag?: string
  media?: React.ReactNode
  children?: React.ReactNode
  accent?: 'cold'
}) {
  const portrait = photoRatio !== '4 / 3' && Number(photoRatio.split('/')[0]) < Number(photoRatio.split('/')[1])
  const side = media ?? photo
  return (
    <section className="on-dark relative isolate overflow-hidden bg-asphalt text-paper">
      <Snow density={45} />
      <div className="wrap relative z-[1] grid items-center md:grid-cols-12 md:gap-x-10">
        <div className={`py-14 md:py-20 ${side ? 'md:col-span-6' : 'md:col-span-12'}`}>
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
          <h1 className="rise rise-1 mt-5 text-6xl sm:text-7xl xl:text-8xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg text-paper/80">{lede}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {side && (
          <div className="pb-14 pr-4 md:col-span-6 md:py-16 md:pr-6">
            {media ? (
              <HeroMedia>{media}</HeroMedia>
            ) : (
              <HeroMedia name={photo} alt={photoAlt} position={photoPos} portrait={portrait} tag={photoTag} />
            )}
          </div>
        )}
      </div>
      <div className="lane-xmas lane-move h-1 bg-brand" aria-hidden="true" />
    </section>
  )
}
