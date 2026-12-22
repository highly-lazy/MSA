import Link from 'next/link'
import { COMPANY } from '@/lib/site'
import Icon from './Icon'

export default function CtaBand() {
  return (
    <section className="cta-band bg-brand text-white">
      <div className="wrap grid gap-10 py-16 md:grid-cols-12 md:items-end md:py-20">
        <div className="md:col-span-7">
          <p className="xmas-only label mb-4 font-bold">Holiday season · book holiday freight early</p>
          <h2 className="text-6xl md:text-8xl">Get a quote or apply to drive</h2>
        </div>
        <div className="grid gap-3 md:col-span-5">
          <Link href="/brokers#quote" className="btn btn-ink justify-between">Get a Quote <Icon name="arrow" /></Link>
          <Link href="/drivers#apply" className="btn btn-line justify-between">Drive for MSA <Icon name="arrow" /></Link>
          <a href={COMPANY.phoneHref} className="label mt-2 font-bold">Or call dispatch · {COMPANY.phone}</a>
        </div>
      </div>
    </section>
  )
}
