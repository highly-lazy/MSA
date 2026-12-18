import CtaBand from '@/components/CtaBand'
import Manifest from '@/components/Manifest'
import PageHero from '@/components/PageHero'
import Photo, { hasImage } from '@/components/Photo'
import Reveal from '@/components/Reveal'
import SectionHead from '@/components/SectionHead'
import { pageMeta } from '@/lib/seo'
import { countNew, PLACEHOLDERS } from '@/lib/site'

export const metadata = pageMeta({
  title: 'Our Fleet — New Trucks, Dry Van and Reefer Trailers',
  description:
    'The MSA Transportation Inc. fleet: new tractors, new dry van and reefer trailers, dispatched from our Fairless Hills, PA yard.',
  path: '/fleet',
})

// Add fleet-05.jpg … fleet-08.jpg to public/images and they join the gallery.
const ALTS: Record<string, string> = {
  'fleet-01.jpg': 'MSA Transportation Volvo tractor, unit 033, with a refrigerated trailer',
  'fleet-02.jpg': 'MSA Transportation unit 999 with dry van trailer MSA3026',
  'fleet-03.jpg': 'New Volvo VNL tractor, front view',
  'fleet-04.jpg': 'MSA Transportation unit 033 with reefer trailer 046926',
}
const GALLERY = Array.from({ length: 8 }, (_, i) => `fleet-0${i + 1}.jpg`).filter(hasImage)
// Asymmetric rhythm: wide, narrow / narrow, wide, …
const SPAN = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7']
const RATIO = ['4 / 3', '1 / 1', '1 / 1', '4 / 3']
const POS: Record<string, string> = { 'fleet-02.jpg': '55% 70%', 'fleet-03.jpg': '50% 55%' }

export default function Fleet() {
  return (
    <>
      <PageHero
        code="FLT"
        label="Fleet"
        title={<>New trucks.<br />New trailers.</>}
        lede="We run new equipment because it breaks down less, passes inspection and keeps good drivers. All of it dispatched from one yard in Fairless Hills, PA."
        photo="fleet-03.jpg"
        photoAlt="New Volvo VNL tractor, front view"
      />
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHead n="01" label="Inventory" title="On the sheet" />
          </div>
          <Manifest
            className="md:col-span-6 md:col-start-7"
            rows={[
              ['Tractors', countNew(PLACEHOLDERS.TRUCK_COUNT)],
              ['Dry van trailers', 'New'],
              ['Reefer trailers', 'New'],
              ['Total trailers', PLACEHOLDERS.TRAILER_COUNT],
              ['Power only', 'Tractor + driver for your trailer'],
              ['Yard', 'Fairless Hills, PA'],
            ]}
          />
        </div>
        <div className="wrap mt-16">
          <SectionHead n="02" label="Gallery" title="In the yard, on the road" />
          <div className="mt-10 grid gap-4 md:auto-rows-[26rem] md:grid-cols-12">
            {GALLERY.map((name, i) => (
              <Reveal as="figure" key={name} className={`${SPAN[i % 4]} md:h-full`}>
                <Photo
                  name={name}
                  alt={ALTS[name] ?? `MSA Transportation fleet photo ${i + 1}`}
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className={`zoom md:h-full ${RATIO[i % 4] === '1 / 1' ? 'aspect-square' : 'aspect-[4/3]'} md:aspect-auto`}
                  position={POS[name]}
                />
              </Reveal>
            ))}
          </div>
          {[
            ['fleet-cab-interior.jpg', 'Interior of a new MSA Transportation truck'],
            ['reefer-unit-detail.jpg', 'Reefer unit display on an MSA Transportation trailer'],
          ].some(([n]) => hasImage(n)) && (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {[
                ['fleet-cab-interior.jpg', 'Interior of a new MSA Transportation truck'],
                ['reefer-unit-detail.jpg', 'Reefer unit display on an MSA Transportation trailer'],
              ]
                .filter(([n]) => hasImage(n))
                .map(([n, alt]) => (
                  <Photo key={n} name={n} alt={alt} sizes="(min-width: 768px) 50vw, 100vw" ratio="4 / 3" className="zoom" />
                ))}
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
