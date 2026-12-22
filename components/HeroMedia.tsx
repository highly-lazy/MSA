import Photo from './Photo'

// Hero photo with an offset brand frame, a dotted accent and a small caption
// tag. The photo wipes in from the left and settles from a slight zoom on
// load (switched off for reduced motion in globals.css).
export default function HeroMedia({
  name,
  alt,
  position,
  portrait,
  tag,
  children,
}: {
  name?: string
  alt?: string
  position?: string
  portrait?: boolean
  /** Short caption on the photo, e.g. "Unit 033 · 53 ft reefer". */
  tag?: string
  /** A drawn panel instead of a photo. */
  children?: React.ReactNode
}) {
  return (
    <div className={`hero-media relative ${portrait ? 'mx-auto max-w-[30rem] md:mr-0' : ''}`}>
      {/* offset outline frame */}
      <div className="hero-frame absolute inset-0 translate-x-4 translate-y-4 border-2 border-sky/50 md:translate-x-6 md:translate-y-6" aria-hidden="true" />
      {/* dotted accent, top left */}
      <div
        className="hero-frame absolute -left-5 -top-5 h-28 w-28 opacity-60 [background-image:radial-gradient(var(--color-sky)_1.5px,transparent_1.5px)] [background-size:12px_12px] md:-left-8 md:-top-8"
        aria-hidden="true"
      />
      <div className="hero-reveal relative overflow-hidden bg-asphalt-2 shadow-[0_30px_60px_rgb(0_0_0/0.4)]">
        {children ? (
          <div className="relative aspect-[4/3]">{children}</div>
        ) : (
          <Photo
            name={name!}
            alt={alt ?? ''}
            position={position}
            ratio={portrait ? '4 / 5' : '4 / 3'}
            sizes="(min-width: 768px) 48vw, 100vw"
            priority
            className="hero-zoom"
          />
        )}
        {/* soft fade at the bottom so the tag reads on any photo */}
        {tag && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" aria-hidden="true" />}
      </div>
      {tag && (
        <p className="hero-tag absolute bottom-4 left-4 flex items-center gap-2 bg-white px-3 py-2 text-sm font-semibold text-asphalt shadow-lg md:bottom-6 md:left-6">
          <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
          {tag}
        </p>
      )}
    </div>
  )
}
