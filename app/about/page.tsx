import Addresses from '@/components/Addresses'
import CtaBand from '@/components/CtaBand'
import Manifest from '@/components/Manifest'
import PageHero from '@/components/PageHero'
import Photo from '@/components/Photo'
import Reveal from '@/components/Reveal'
import { GuideSign } from '@/components/Signs'
import SectionHead from '@/components/SectionHead'
import { pageMeta } from '@/lib/seo'
import { addressLine, COMPANY } from '@/lib/site'

export const metadata = pageMeta({
  title: 'About — Jamison Office and Fairless Hills Yard',
  description:
    'MSA Transportation Inc. is an asset-based truckload carrier with an office in Jamison, PA and a yard in Fairless Hills, PA. USDOT 3498597, MC 1153963.',
  path: '/about',
})

export default function About() {
  // TODO(owner): once the yard street address is in lib/site.ts the map pins the exact spot.
  const mapQuery = encodeURIComponent(addressLine(COMPANY.yard))
  return (
    <>
      <PageHero
        code="ABT"
        label="About"
        title={<>Two addresses.<br />One dispatch.</>}
        lede="MSA Transportation Inc. is an asset-based truckload carrier. We plan freight from our office in Jamison, PA and run it out of our yard in Fairless Hills, PA."
        photo="fleet-01.jpg"
        photoAlt="MSA Transportation Volvo tractor, unit 033, with a refrigerated trailer"
      />
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <SectionHead n="01" label="Who we are" title={<>Carrier,<br />not a broker</>} />
            <div className="mt-8 space-y-4 text-lg text-asphalt/80">
              <p>
                We own the trucks and trailers that haul your freight, and the drivers in them work for us. Our model is simple: lanes contracted with
                large freight brokers, planned as round trips, with spot freight where it fits.
              </p>
              <p>
                Equipment is new. Drivers are experienced, with many years on the road. Dispatch sits in Jamison and answers the phone.
              </p>
            </div>
          </div>
          <Reveal className="md:col-span-5 md:col-start-8">
            <Manifest
              rows={[
                ['Legal name', COMPANY.name],
                ['Type', 'Asset-based truckload carrier'],
                ['Equipment', COMPANY.equipment.join(' · ')],
                ['Coverage', COMPANY.coverage],
                ['USDOT', COMPANY.usdot],
                ['MC', COMPANY.mc],
              ]}
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-2 py-20 md:py-28">
        <div className="wrap">
          <SectionHead n="02" label="Locations" title={<>Office &amp;<br />yard</>} />
          <div className="mt-12 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <Photo
                name="hero-yard-wide.jpg"
                alt="The MSA Transportation yard in Fairless Hills, PA"
                sizes="(min-width: 768px) 40vw, 100vw"
                ratio="4 / 3"
                fallback={
                  <GuideSign
                    label="Highway sign: MSA office in Jamison, PA and yard in Fairless Hills, PA"
                    caption="MSA TRANSPORTATION · BUCKS COUNTY, PA"
                    rows={[
                      { text: 'Jamison', sub: 'OFFICE · DISPATCH', arrow: '↖' },
                      { text: 'Fairless Hills', sub: 'YARD · TRUCKS & TRAILERS', arrow: '↗' },
                    ]}
                  />
                }
              />
              <div className="mt-6"><Addresses /></div>
            </div>
            <div className="md:col-span-7">
              <div className="relative h-[28rem] border-2 border-asphalt bg-asphalt-2 md:h-full md:min-h-[32rem]">
                {/* Shown until (or if) the map loads */}
                <div className="absolute inset-0 grid place-items-center text-center text-paper/70">
                  <p className="label">Map · Fairless Hills, PA</p>
                </div>
                <iframe
                  title="Map of the MSA Transportation yard in Fairless Hills, PA"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  className="relative h-full w-full grayscale"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="label mt-3 inline-block underline underline-offset-4"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
