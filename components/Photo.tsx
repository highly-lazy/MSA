import fs from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import blur from '@/lib/blur.json'

// Owner-supplied photo from /public/images. If the file is missing, a neutral
// asphalt block labelled with the expected file name stands in — never a stock
// or AI image. Checked at build time; add the file and redeploy.
export const hasImage = (name: string) => fs.existsSync(path.join(process.cwd(), 'public', 'images', name))

type Props = {
  name: string
  alt: string
  sizes: string
  priority?: boolean
  className?: string
  /** CSS aspect ratio of the frame, e.g. "4 / 3". Omit when the parent sets the height. */
  ratio?: string
  /** object-position of the photo, e.g. '70% 50%' */
  position?: string
  /** Drawn graphic to show while the photo is missing. */
  fallback?: React.ReactNode
}

export default function Photo({ name, alt, sizes, priority, className = '', ratio, position, fallback }: Props) {
  const style = ratio ? { aspectRatio: ratio } : undefined
  if (!hasImage(name) && fallback) {
    return (
      <div style={style} className={`relative overflow-hidden bg-asphalt-2 ${className}`}>
        {fallback}
      </div>
    )
  }
  if (!hasImage(name)) {
    // Development: say which file is missing. Live site: a plain asphalt plate
    // with a lane stripe, so nothing looks broken while photos are pending.
    const dev = process.env.NODE_ENV !== 'production'
    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`relative flex items-start overflow-hidden bg-[#24282c] ${className}`}
      >
        <div className="absolute inset-0 opacity-40 [background:repeating-linear-gradient(135deg,transparent_0_22px,#30353a_22px_23px)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgb(90_184_239/0.08),transparent_60%)]" />
        {dev ? (
          <span className="label relative m-3 bg-asphalt px-2 py-1 text-concrete-light">PHOTO: {name}</span>
        ) : (
          <span className="label absolute bottom-4 left-4 text-[0.65rem] text-concrete">MSA · TRANSPORTATION</span>
        )}
        <span className="lane absolute inset-x-0 bottom-0 h-[3px] opacity-60" aria-hidden="true" />
      </div>
    )
  }
  return (
    <div style={style} className={`relative overflow-hidden bg-asphalt-2 ${className}`}>
      <Image
        src={`/images/${name}`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={(blur as Record<string, string>)[name] ? 'blur' : 'empty'}
        blurDataURL={(blur as Record<string, string>)[name]}
        className="object-cover"
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  )
}
