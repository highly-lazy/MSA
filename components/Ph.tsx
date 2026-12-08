import { isPlaceholder } from '@/lib/site'

// Renders a value; unfilled {{PLACEHOLDERS}} get a dashed signal outline.
export default function Ph({ v }: { v: string }) {
  return isPlaceholder(v) ? <span className="ph" title="Placeholder — fill in lib/site.ts">{v}</span> : <>{v}</>
}
