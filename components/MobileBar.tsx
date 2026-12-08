import Link from 'next/link'
import { COMPANY } from '@/lib/site'

// Sticky bottom bar on phones: Call · Quote · Apply.
export default function MobileBar() {
  const cell = 'press flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 font-display text-lg font-bold uppercase tracking-wider'
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 flex border-t-2 border-signal bg-asphalt text-paper md:hidden pb-[env(safe-area-inset-bottom)]">
      <a href={COMPANY.phoneHref} className={cell}>Call</a>
      <Link href="/brokers#quote" className={`${cell} bg-signal text-asphalt`}>Quote</Link>
      <Link href="/drivers#apply" className={cell}>Apply</Link>
    </nav>
  )
}
