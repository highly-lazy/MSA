import Image from 'next/image'

// The MSA shield logo (public/brand/msa-logo.png, transparent background).
// Height drives the size; width follows the logo's 960×604 shape.
export default function Logo({ className = 'h-12 w-auto', priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/msa-logo.png"
      alt="MSA Transportation Inc."
      width={960}
      height={604}
      sizes="160px"
      priority={priority}
      className={className}
    />
  )
}
