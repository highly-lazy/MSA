// Wordmark set in the display face, with a lane-line underscore. Not an image.
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="font-display text-[1.9rem] font-extrabold tracking-tight">MSA</span>
      <span className="label -mt-0.5 text-[0.6rem] tracking-[0.28em]">Transportation</span>
      <span className="lane mt-1 h-[3px] w-full" aria-hidden="true" />
    </span>
  )
}
