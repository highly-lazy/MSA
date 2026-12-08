import Photo from './Photo'

// Inner-page hero: text left, photo bleeding off the right edge.
export default function PageHero({
  code,
  label,
  title,
  lede,
  photo,
  photoAlt,
  children,
  accent,
}: {
  code: string
  label: string
  title: React.ReactNode
  lede: React.ReactNode
  photo?: string
  photoAlt?: string
  children?: React.ReactNode
  accent?: 'cold'
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-asphalt text-paper">
      <div className="grid md:grid-cols-12">
        <div className="wrap md:col-span-7 md:pr-12 md:mr-0 py-16 md:py-24">
          <p className="label text-concrete-light">
            <span className={accent === 'cold' ? 'text-cold' : 'text-signal'}>{code}</span> / {label}
          </p>
          <h1 className="mt-5 text-6xl sm:text-7xl lg:text-8xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg text-paper/80">{lede}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {photo && (
          <Photo
            name={photo}
            alt={photoAlt ?? ''}
            sizes="(min-width: 768px) 42vw, 100vw"
            priority
            className="min-h-64 md:col-span-5 md:min-h-full"
          />
        )}
      </div>
      <div className={accent === 'cold' ? 'h-1 bg-[repeating-linear-gradient(90deg,var(--color-cold)_0_28px,transparent_28px_48px)]' : 'lane'} aria-hidden="true" />
    </section>
  )
}
