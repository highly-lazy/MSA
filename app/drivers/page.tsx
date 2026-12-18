import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import Manifest from '@/components/Manifest'
import PageHero from '@/components/PageHero'
import Photo from '@/components/Photo'
import Ph from '@/components/Ph'
import Reveal from '@/components/Reveal'
import { GuideSign } from '@/components/Signs'
import SectionHead from '@/components/SectionHead'
import DriverForm from '@/components/forms/DriverForm'
import { pageMeta } from '@/lib/seo'
import { COMPANY, isPlaceholder, PLACEHOLDERS, SHOW_PLACEHOLDERS } from '@/lib/site'

export const metadata = pageMeta({
  title: 'CDL-A Truck Driver Jobs — Drive for MSA Transportation',
  description:
    'Drive for MSA Transportation Inc. out of Fairless Hills, PA: new trucks and trailers, round trips and contracted lanes. Experienced CDL-A drivers, apply online.',
  path: '/drivers',
})

export default function Drivers() {
  return (
    <>
      <PageHero
        code="DRV"
        label="Drive for MSA"
        title={<>Drive new.<br />Run planned.</>}
        lede="We hire experienced CDL-A drivers. New trucks and trailers, round trips and contracted lanes out of Fairless Hills, PA."
        photo="fleet-04.jpg"
        photoAlt="MSA Transportation unit 033, a new Volvo VNL"
      >
        <a href="#apply" className="btn btn-signal">Apply now <Icon name="arrow" /></a>
        <a href={COMPANY.phoneHref} className="btn btn-line">Call {COMPANY.phone}</a>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead n="01" label="What you get" title={<>The<br />offer</>} />
            <Manifest
              className="mt-8"
              rows={[
                ['Pay', PLACEHOLDERS.DRIVER_PAY],
                ['Home time', PLACEHOLDERS.HOME_TIME],
                ['Trucks', 'New'],
                ['Trailers', 'New — dry van and reefer'],
                ['Freight', 'Round trips and contracted broker lanes'],
                ['Yard', 'Fairless Hills, PA'],
              ]}
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHead n="02" label="Requirements" title={<>What we<br />look for</>} />
            <ul className="mt-8 border-t-2 border-asphalt">
              {[
                <>Valid Class A CDL</>,
                isPlaceholder(PLACEHOLDERS.MIN_EXPERIENCE) && !SHOW_PLACEHOLDERS ? (
                  <>Verifiable CDL-A driving experience</>
                ) : (
                  <>At least <Ph v={PLACEHOLDERS.MIN_EXPERIENCE} /> years of CDL-A experience</>
                ),
                <>Current DOT medical card</>,
                <>Driving record and background reviewed as federal rules require</>,
              ].map((r, i) => (
                <Reveal as="li" key={i} className="step grid grid-cols-[3rem_1fr] border-b border-rule py-4 text-lg">
                  <span className="step-n label pt-1.5 text-concrete-dark">0{i + 1}</span>
                  <span>{r}</span>
                </Reveal>
              ))}
            </ul>
            <Photo
              name="fleet-cab-interior.jpg"
              alt="Inside the cab of a new MSA Transportation truck"
              sizes="(min-width: 1024px) 40vw, 100vw"
              ratio="4 / 3"
              className="mt-10"
              fallback={
                <GuideSign
                  label="Highway sign: round trips, home to Fairless Hills, PA"
                  caption="MSA · PLANNED ROUND TRIPS"
                  rows={[
                    { text: 'Round trips', sub: 'CONTRACTED LANES', arrow: '↗' },
                    { text: 'Home', sub: 'FAIRLESS HILLS, PA', arrow: '←' },
                  ]}
                />
              }
            />
          </div>
        </div>
      </section>

      <section id="apply" className="scroll-mt-20 bg-asphalt py-20 text-paper md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead dark n="03" label="Application" title={<>Apply<br />in minutes</>} />
            <p className="mt-6 text-paper/75">Short form. We call you back to talk through the rest.</p>
          </div>
          <div className="bg-paper p-6 text-asphalt sm:p-10 lg:col-span-8">
            <DriverForm />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
