import { isPlaceholder, SHOW_PLACEHOLDERS } from '@/lib/site'

// Renders a value; unfilled {{PLACEHOLDERS}} get a dashed signal outline.
export default function Ph({ v }: { v: string }) {
  if (isPlaceholder(v) && !SHOW_PLACEHOLDERS) return null
  return isPlaceholder(v) ? <span className="ph" title="Placeholder — fill in lib/site.ts">{v}</span> : <>{v}</>
}
