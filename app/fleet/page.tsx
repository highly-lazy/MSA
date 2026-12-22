import fs from 'node:fs'
import path from 'node:path'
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

// fleet-03 is the page hero; the rest form the gallery. Add fleet-05.jpg …
// fleet-08.jpg to public/images and they join it.
const ALTS: Record<string, string> = {
  'fleet-01.jpg': 'MSA Transportation Volvo tractor, unit 033, with a refrigerated trailer',
  'fleet-02.jpg': 'MSA Transportation unit 999 with dry van trailer MSA3026',
  'fleet-04.jpg': 'Driver side of MSA Transportation unit 033 with reefer trailer',
}
const GALLERY = ['fleet-01.jpg', 'fleet-02.jpg', 'fleet-04.jpg', 'fleet-05.jpg', 'fleet-06.jpg', 'fleet-07.jpg', 'fleet-08.jpg'].filter(hasImage)
// First three: two landscapes stacked on the left, the portrait photo tall on the right.
const CELL = ['md:col-span-7', 'md:col-span-5 md:row-span-2', 'md:col-span-7']
const POS: Record<string, string> = { 'fleet-02.jpg': '55% 70%' }

// Pre-trip inspection video: drop public/videos/pti.mp4 (and optionally
// pti-poster.jpg) in and the section appears.
const hasVideo = fs.existsSync(path.join(process.cwd(), 'public', 'videos', 'pti.mp4'))
const hasPoster = fs.existsSync(path.join(process.cwd(), 'public', 'videos', 'pti-poster.jpg'))

export default function Fleet() {
  return (
    <>
      <PageHero
        label="Fleet"
        title={<>Our<br />fleet</>}
        lede="We run new equipment because it breaks down less, passes inspection and keeps good drivers. All of it dispatched from one yard in Fairless Hills, PA."
        photo="fleet-03.jpg"
        photoAlt="New Volvo VNL tractor, front view"
        photoRatio="3 / 4"
        photoTag="New Volvo VNL tractor"
        photoPos="50% 38%"
      />
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHead label="Inventory" title="Equipment" />
          </div>
          <Manifest
            className="md:col-span-6 md:col-start-7"
            rows={[
              ['Tractors', countNew(PLACEHOLDERS.TRUCK_COUNT)],
              ['Dry van trailers', '53 ft, new'],
              ['Reefer trailers', '53 ft, new'],
              ['Total trailers', PLACEHOLDERS.TRAILER_COUNT],
              ['Power only', 'Tractor + driver for your trailer'],
              ['Yard', 'Fairless Hills, PA'],
            ]}
          />
        </div>
        <div className="wrap mt-16">
          <SectionHead label="Gallery" title="Photos" />
          <div className="mt-10 grid gap-4 md:auto-rows-[20rem] md:grid-cols-12 lg:auto-rows-[24rem]">
            {GALLERY.map((name, i) => (
              <Reveal as="figure" key={name} className={`${CELL[i] ?? 'md:col-span-6'} md:h-full`}>
                <Photo
                  name={name}
                  alt={ALTS[name] ?? `MSA Transportation fleet photo ${i + 1}`}
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className={`zoom md:h-full ${name === 'fleet-02.jpg' ? 'aspect-[3/4]' : 'aspect-[4/3]'} md:aspect-auto`}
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
      {hasVideo && (
        <section className="on-dark bg-asphalt py-20 text-paper md:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHead dark label="Safety" title={<>Pre-trip<br />inspection</>} />
              <p className="mt-6 max-w-lg text-lg text-paper/80">
                Before every trip our drivers walk the truck and trailer: engine bay, steering, tires, brakes, lights, coupling and the trailer itself. This is one of those walk-arounds, start to finish.
              </p>
            </div>
            <figure className="mx-auto w-full max-w-sm lg:col-span-5 lg:col-start-8">
              <video
                className="aspect-[29/53] w-full bg-black"
                controls
                playsInline
                preload="none"
                poster={hasPoster ? '/videos/pti-poster.jpg' : undefined}
              >
                <source src="/videos/pti.mp4" type="video/mp4" />
              </video>
              <figcaption className="mt-3 text-sm text-concrete-light">Pre-trip inspection by an MSA Transportation driver · 4:44</figcaption>
            </figure>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  )
}
