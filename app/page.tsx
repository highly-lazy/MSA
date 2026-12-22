import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import LaneMap from '@/components/LaneMap'
import Manifest from '@/components/Manifest'
import Photo from '@/components/Photo'
import Reveal from '@/components/Reveal'
import SectionHead from '@/components/SectionHead'
import { HiringSign } from '@/components/Signs'
import Snow from '@/components/Snow'
import Testimonials from '@/components/Testimonials'
import TrustStrip from '@/components/TrustStrip'
import { SERVICES } from '@/lib/services'
import { PAY_SUMMARY } from '@/lib/driverPay'
import { COMPANY, countNew, PLACEHOLDERS } from '@/lib/site'

export default function Home() {
  const equipment = SERVICES.filter((s): s is typeof s & { photo: string } => s.slug !== 'dedicated-lanes' && !!s.photo)
  return (
    <>
      {/* HERO — text left, the whole truck right */}
      <section className="on-dark relative isolate overflow-hidden bg-asphalt text-paper">
        <Snow />
        <div className="wrap grid items-center lg:grid-cols-12 lg:gap-x-12">
          <div className="py-14 md:py-20 lg:col-span-6">
            <p className="rise rise-1 label text-sky">Asset-based truckload carrier · Fairless Hills, PA</p>
            <h1 className="rise rise-2 mt-5 text-[3.4rem] leading-[0.92] sm:text-7xl xl:text-[5.5rem]">
              Dry van, reefer and power&nbsp;only
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl text-lg text-paper/85">
              New trucks and experienced drivers. We run contracted lanes for large freight brokers and take spot loads that fit our round trips, across the {COMPANY.coverage}.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3">
              <Link href="/brokers#quote" className="btn btn-signal">Get a Quote <Icon name="arrow" /></Link>
              <Link href="/drivers#apply" className="btn btn-line">Drive for MSA</Link>
            </div>
          </div>
          <div className="pb-12 lg:col-span-6 lg:py-16">
            <Photo
              name="hero-truck-highway.jpg"
              alt="MSA Transportation Volvo tractor, unit 033, with a refrigerated trailer"
              sizes="(min-width: 1024px) 48vw, 100vw"
              priority
              ratio="4 / 3"
              position="50% 62%"
              className="w-full ring-1 ring-white/10 shadow-[0_30px_60px_rgb(0_0_0/0.35)]"
            />
          </div>
        </div>
        <dl className="wrap grid grid-cols-2 border-t border-rule-dark md:grid-cols-4">
          {[
            ['Equipment', 'Dry van · Reefer · Power only'],
            ['Coverage', '48 states'],
            ['Yard', 'Fairless Hills, PA'],
            ['Office', 'Jamison, PA'],
          ].map(([k, v]) => (
            <div key={k} className="py-4 pr-4">
              <dt className="label text-concrete-light">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <TrustStrip />

      {/* EQUIPMENT */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead
            label="Equipment"
            title={<>What we<br />haul</>}
            lede="Our own tractors and trailers, all new, all dispatched from one yard. Pick the trailer, or bring your own."
          />
          <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {equipment.map((s) => (
              <Reveal key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group block">
                  <Photo name={s.photo} alt={s.photoAlt} sizes="(min-width: 768px) 33vw, 100vw" ratio="1 / 1" position={s.photoPos} className="zoom" />
                  <div className="card-rule mt-4 flex items-baseline justify-between gap-4 border-b-2 border-asphalt pb-3">
                    <h3 className="text-4xl">{s.name}</h3>
                    <Icon name="arrow" />
                  </div>
                  <p className="mt-3 max-w-md text-asphalt/80">{s.lede}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="on-dark bg-asphalt py-20 text-paper md:py-28">
        <div className="wrap">
          <SectionHead
            dark
            label="How we work"
            title={<>Contracted lanes,<br />round trips</>}
            lede="Most of our freight is planned: lanes we run on contract with large freight brokers, built as round trips so trucks come back loaded and drivers come back home."
          />
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <LaneMap className="min-w-0 lg:col-span-8" />
            <ol className="grid content-start gap-0 lg:col-span-4">
              {[
                ['Lane', 'You send the lane, equipment and dates.'],
                ['Rate', 'Dispatch prices it and confirms a truck.'],
                ['Run', 'An experienced driver in a new truck picks up.'],
                ['Repeat', 'Recurring freight becomes a contracted lane.'],
              ].map(([h, p], i) => (
                <li key={h} className="step grid grid-cols-[3rem_1fr] border-t border-rule-dark py-5">
                  <span className="step-n pt-0.5 font-display text-2xl font-bold text-signal">{i + 1}</span>
                  <span>
                    <span className="font-display text-2xl font-bold uppercase">{h}</span>
                    <span className="mt-1 block text-paper/75">{p}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FLEET */}
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <SectionHead label="Fleet" title={<>Our<br />fleet</>} />
            <p className="mt-6 max-w-lg text-lg text-asphalt/80">
              New tractors with dry van and reefer trailers, owned by MSA and kept at our yard in Fairless Hills, PA. Every truck gets a pre-trip inspection before it rolls.
            </p>
            <Link href="/fleet" className="btn btn-line mt-8">See the fleet <Icon name="arrow" /></Link>
          </div>
          <Reveal className="md:col-span-5 md:col-start-8">
            <Manifest
              rows={[
                ['Tractors', countNew(PLACEHOLDERS.TRUCK_COUNT)],
                ['Trailers', countNew(PLACEHOLDERS.TRAILER_COUNT)],
                ['Types', '53 ft dry van · 53 ft reefer'],
                ['Home base', 'Fairless Hills, PA'],
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* DRIVERS */}
      <section className="bg-paper-2 py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-5">
            <Photo name="driver-01.jpg" alt="MSA Transportation driver beside a truck" sizes="(min-width: 768px) 40vw, 100vw" ratio="4 / 5" className="zoom" fallback={<HiringSign />} />
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <SectionHead label="Drivers" title={<>CDL-A driving<br />jobs</>} />
            <p className="mt-6 text-lg text-asphalt/80">
              Paid per mile or by percentage, solo or team. New to trucking? We train you and put you in a truck. Use the pay calculator to see what you could earn.
            </p>
            <Manifest
              className="mt-8"
              rows={[
                ['Pay', PAY_SUMMARY],
                ['Solo / team', 'Both'],
                ['No experience', 'We train you'],
                ['Equipment', 'New trucks and trailers'],
                ['Runs', 'Round trips · Regional · OTR'],
              ]}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/drivers#apply" className="btn btn-ink">Apply now <Icon name="arrow" /></Link>
              <Link href="/drivers#pay" className="btn btn-line">Pay calculator</Link>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <CtaBand />
    </>
  )
}
