import Link from 'next/link'
import { notFound } from 'next/navigation'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import Manifest from '@/components/Manifest'
import PageHero from '@/components/PageHero'
import Photo from '@/components/Photo'
import Reveal from '@/components/Reveal'
import { LanesSign, ReeferDisplay } from '@/components/Signs'
import { pageMeta } from '@/lib/seo'
import { SERVICES, serviceBySlug } from '@/lib/services'

export const dynamicParams = false

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug)
  if (!s) return {}
  return pageMeta({ title: s.title, description: s.description, path: `/services/${s.slug}` })
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug)
  if (!s) notFound()
  const others = SERVICES.filter((o) => o.slug !== s.slug)

  return (
    <>
      <PageHero label={s.name} crumbs={[{ href: '/services', label: 'Services' }]} title={s.h1} lede={s.lede} photo={s.photo} photoAlt={s.photoAlt} photoPos={s.photoPos} photoRatio={s.photoRatio} media={s.photo ? undefined : <div className="grid h-full place-items-center bg-[#1b1e21]"><div className="aspect-[4/3] w-full"><LanesSign /></div></div>}>
        <Link href={`/brokers?equipment=${encodeURIComponent(s.name)}#quote`} className="btn btn-signal">Get a {s.name} Quote <Icon name="arrow" /></Link>
        <Link href="/contact" className="btn btn-line">Ask dispatch</Link>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <h2 className="text-5xl">What you get</h2>
            <ul className="mt-8 border-t-2 border-asphalt">
              {s.points.map((pt, i) => (
                <li key={pt} className="step grid grid-cols-[3rem_1fr] border-b border-rule py-4 text-lg">
                  <span className="step-n pt-0.5 font-display text-xl font-bold text-concrete-dark">{i + 1}</span>
                  {pt}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8">
            <h2 className="text-5xl">At a glance</h2>
            <Manifest className="mt-8" rows={s.manifest} />
            {s.slug === 'reefer' && (
              <Photo name="reefer-unit-detail.jpg" alt="Close-up of a reefer unit temperature display" sizes="(min-width: 768px) 40vw, 100vw" ratio="4 / 3" className="mt-8" fallback={<ReeferDisplay />} />
            )}
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-2 py-16">
        <div className="wrap">
          <h2 className="label text-concrete-dark">Other services</h2>
          <ul className="mt-6 grid gap-px bg-rule md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug} className="bg-paper-2">
                <Link href={`/services/${o.slug}`} className="group flex items-baseline justify-between gap-4 p-6 transition-colors hover:bg-asphalt hover:text-paper">
                  <span className="font-display text-3xl font-extrabold uppercase">{o.name}</span>
                  <span className="label text-concrete-dark transition-transform group-hover:translate-x-1 group-hover:text-signal">{o.code} →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
