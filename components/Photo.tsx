import fs from 'node:fs'
import path from 'node:path'
import Image from 'next/image'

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
}

export default function Photo({ name, alt, sizes, priority, className = '', ratio }: Props) {
  const style = ratio ? { aspectRatio: ratio } : undefined
  if (!hasImage(name)) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`relative flex items-start overflow-hidden bg-[#2b2f33] ${className}`}
      >
        <div className="absolute inset-0 opacity-30 [background:repeating-linear-gradient(135deg,transparent_0_22px,#3a3f44_22px_23px)]" />
        <span className="label relative m-3 bg-asphalt px-2 py-1 text-concrete-light">PHOTO: {name}</span>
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
        className="object-cover"
      />
    </div>
  )
}
