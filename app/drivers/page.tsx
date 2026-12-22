import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import Manifest from '@/components/Manifest'
import PageHero from '@/components/PageHero'
import Photo from '@/components/Photo'
import Reveal from '@/components/Reveal'
import { GuideSign } from '@/components/Signs'
import SectionHead from '@/components/SectionHead'
import DriverForm from '@/components/forms/DriverForm'
import { pageMeta } from '@/lib/seo'
import PayCalculator from '@/components/PayCalculator'
import { DRIVER_PAY, PAY_SUMMARY, usd } from '@/lib/driverPay'
import { PLACEHOLDERS } from '@/lib/site'

export const metadata = pageMeta({
  title: 'CDL-A Truck Driver Jobs — Drive for MSA Transportation',
  description:
    'CDL-A jobs at MSA Transportation Inc., Fairless Hills, PA: $0.75 per mile or 27–30% of gross, solo and team, training for new drivers. Apply online.',
  path: '/drivers',
})

const OFFER: [string, string][] = [
  ['Per mile', `$${DRIVER_PAY.perMile.toFixed(2)} for every mile you drive.`],
  ['Or percentage', `${DRIVER_PAY.percentMin}% to ${DRIVER_PAY.percentMax}% of the truck's gross, set by your experience.`],
  ['Solo gross', `Solo trucks are planned to gross ${usd(DRIVER_PAY.soloGrossMin)}–${usd(DRIVER_PAY.soloGrossMax)} a week.`],
  ['Team gross', `Team trucks are planned to gross ${usd(DRIVER_PAY.teamGrossMin)}+ a week.`],
  ['New to trucking?', 'Ask about our training program: we train you and put you in a truck.'],
  ['Domiciled & non-domiciled', 'We hire both domiciled and non-domiciled CDL holders.'],
]

const REQUIREMENTS = [
  'Valid Class A CDL',
  'Minimum 2 years of verifiable tractor-trailer experience',
  'At least 23 years old',
  'Active DOT-certified medical card',
  'No serious violations within the last 3 years',
  'Clean background check',
  'Clean driving record (MVR)',
  'Pass a pre-employment DOT drug test and FMCSA Clearinghouse query',
  'Authorized to work in the United States',
  'Read and speak English well enough for DOT rules',
]

export default function Drivers() {
  return (
    <>
      <PageHero
        label="Drivers"
        title={<>CDL-A<br />driver jobs</>}
        lede={`${PAY_SUMMARY}. Solo and team, with a training program for new drivers. New trucks, 53 ft trailers, round trips out of Fairless Hills, PA.`}
        photo="fleet-04.jpg"
        photoAlt="Driver side of MSA Transportation unit 033, a new Volvo VNL"
        photoPos="40% 60%"
        photoTag="Unit 033 · driver side"
      >
        <a href="#apply" className="btn btn-signal">Apply now <Icon name="arrow" /></a>
        <a href="#pay" className="btn btn-line">Pay calculator</a>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead
            label="The offer"
            title={<>What you<br />get</>}
            lede="Pick how you want to be paid. Experienced or brand new, solo or team, there is a seat for you."
          />
          <div className="mt-12 grid gap-px border-2 border-asphalt bg-asphalt md:grid-cols-2 lg:grid-cols-3">
            {OFFER.map(([h, p]) => (
              <Reveal key={h} className="bg-paper p-6 sm:p-8">
                <h3 className="text-3xl">{h}</h3>
                <p className="mt-3 text-asphalt/80">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="pay" className="scroll-mt-28 bg-paper-2 py-20 md:py-28">
        <div className="wrap">
          <SectionHead
            label="Pay calculator"
            title={<>Work out<br />your pay</>}
            lede={`Choose solo or team, then per mile ($${DRIVER_PAY.perMile.toFixed(2)}) or a percentage of the truck's gross (${DRIVER_PAY.percentMin}–${DRIVER_PAY.percentMax}%).`}
          />
          <div className="mt-12"><PayCalculator /></div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead label="Requirements" title={<>What we<br />look for</>} />
            <p className="mt-6 text-lg text-asphalt/80">For experienced drivers, these are the requirements. New to trucking? Apply anyway and ask about our training program.</p>
            <ul className="mt-8 border-t-2 border-asphalt">
              {REQUIREMENTS.map((r) => (
                <li key={r} className="step flex gap-4 border-b border-rule py-4 text-lg">
                  <span className="mt-1 text-signal" aria-hidden="true">✓</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Photo
              name="fleet-cab-interior.jpg"
              alt="Inside the cab of a new MSA Transportation truck"
              sizes="(min-width: 1024px) 40vw, 100vw"
              ratio="4 / 3"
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
            <Manifest
              className="mt-8"
              rows={[
                ['Trucks', 'New'],
                ['Trailers', '53 ft dry van and reefer'],
                ['Freight', 'Round trips and contracted broker lanes'],
                ['Home time', PLACEHOLDERS.HOME_TIME],
                ['Yard', 'Fairless Hills, PA'],
              ]}
            />
          </div>
        </div>
      </section>

      <section id="apply" className="scroll-mt-20 bg-asphalt py-20 text-paper md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead dark label="Application" title={<>Apply<br />online</>} />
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
