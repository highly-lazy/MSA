import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import Manifest from '@/components/Manifest'
import PageHero from '@/components/PageHero'
import Photo from '@/components/Photo'
import Reveal from '@/components/Reveal'
import { SERVICES } from '@/lib/services'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Trucking Services — Dry Van, Reefer, Power Only, Dedicated Lanes',
  description:
    'Truckload services from MSA Transportation Inc.: dry van, refrigerated, power only and dedicated lanes contracted with large freight brokers, across the 48 contiguous states.',
  path: '/services',
})

export default function Services() {
  return (
    <>
      <PageHero
        code="SVC"
        label="Services"
        title={<>Truckload,<br />four ways</>}
        lede="Dry van, reefer and power only on our own new equipment — sold as one-off loads or as dedicated lanes you can count on."
      >
        <Link href="/brokers#quote" className="btn btn-signal">Get a Quote <Icon name="arrow" /></Link>
      </PageHero>
      <div className="wrap divide-y-2 divide-asphalt py-10">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug} as="section" className="group grid gap-8 py-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="label text-concrete-dark">
                <span className={s.accent === 'cold' ? 'text-[#2f6f95]' : 'text-signal'}>0{i + 1}</span> / {s.code}
              </p>
              <h2 className="mt-3 text-5xl md:text-6xl">{s.h1}</h2>
              <p className="mt-4 text-lg text-asphalt/80">{s.lede}</p>
              <Link href={`/services/${s.slug}`} className="btn btn-line mt-6">{s.name} details <Icon name="arrow" /></Link>
            </div>
            <div className="md:col-span-4">
              <Photo name={s.photo} alt={s.photoAlt} sizes="(min-width: 768px) 33vw, 100vw" ratio="4 / 3" position={s.photoPos} className="zoom" />
            </div>
            <Manifest className="md:col-span-3" rows={s.manifest} />
          </Reveal>
        ))}
      </div>
      <CtaBand />
    </>
  )
}
