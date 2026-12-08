import CtaBand from '@/components/CtaBand'
import Manifest from '@/components/Manifest'
import PageHero from '@/components/PageHero'
import Photo from '@/components/Photo'
import Reveal from '@/components/Reveal'
import SectionHead from '@/components/SectionHead'
import { pageMeta } from '@/lib/seo'
import { PLACEHOLDERS } from '@/lib/site'

export const metadata = pageMeta({
  title: 'Our Fleet — New Trucks, Dry Van and Reefer Trailers',
  description:
    'The MSA Transportation Inc. fleet: new tractors, new dry van and reefer trailers, dispatched from our Fairless Hills, PA yard.',
  path: '/fleet',
})

const GALLERY = Array.from({ length: 8 }, (_, i) => `fleet-0${i + 1}.jpg`)
// Asymmetric gallery rhythm
const SPAN = ['md:col-span-7', 'md:col-span-5', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4', 'md:col-span-5', 'md:col-span-7', 'md:col-span-12']
const RATIO = ['3 / 2', '4 / 5', '1 / 1', '1 / 1', '1 / 1', '4 / 5', '3 / 2', '21 / 9']

export default function Fleet() {
  return (
    <>
      <PageHero
        code="FLT"
        label="Fleet"
        title={<>New trucks.<br />New trailers.</>}
        lede="We run new equipment because it breaks down less, passes inspection and keeps good drivers. All of it dispatched from one yard in Fairless Hills, PA."
        photo="hero-yard-wide.jpg"
        photoAlt="MSA Transportation trucks lined up at the Fairless Hills yard"
      />
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHead n="01" label="Inventory" title="On the sheet" />
          </div>
          <Manifest
            className="md:col-span-6 md:col-start-7"
            rows={[
              ['Tractors', `${PLACEHOLDERS.TRUCK_COUNT}, new`],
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
          <div className="mt-10 grid gap-4 md:grid-cols-12">
            {GALLERY.map((name, i) => (
              <Reveal as="figure" key={name} className={SPAN[i]}>
                <Photo name={name} alt={`MSA Transportation fleet photo ${i + 1}`} sizes="(min-width: 768px) 60vw, 100vw" ratio={RATIO[i]} className="zoom" />
              </Reveal>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Photo name="fleet-cab-interior.jpg" alt="Interior of a new MSA Transportation truck" sizes="(min-width: 768px) 50vw, 100vw" ratio="4 / 3" />
            <Photo name="reefer-unit-detail.jpg" alt="Reefer unit display on an MSA Transportation trailer" sizes="(min-width: 768px) 50vw, 100vw" ratio="4 / 3" />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
