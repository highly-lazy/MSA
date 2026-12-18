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
import { COMPANY, countNew, PLACEHOLDERS } from '@/lib/site'

export default function Home() {
  const equipment = SERVICES.filter((s) => s.slug !== 'dedicated-lanes')
  return (
    <>
      {/* HERO — full-bleed photo, text bottom-left */}
      <section className="on-dark relative isolate flex min-h-[min(88svh,58rem)] flex-col justify-end overflow-hidden bg-asphalt text-paper">
        <Photo
          name="hero-truck-highway.jpg"
          alt="MSA Transportation Volvo tractor, unit 033, with a refrigerated trailer"
          sizes="100vw"
          priority
          position="68% 55%"
          className="!absolute inset-0 -z-10"
        />
        <Snow />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(17_19_21/0.15)_0%,rgb(17_19_21/0.35)_45%,rgb(17_19_21/0.92)_100%)]" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(17_19_21/0.85)_0%,rgb(17_19_21/0.55)_38%,transparent_68%)]" aria-hidden="true" />
        <div className="wrap relative pb-10 pt-24 md:pb-12">
          <p className="rise rise-1 label text-paper/80"><span className="text-signal">MSA-01</span> / Asset-based truckload carrier · Fairless Hills, PA</p>
          <h1 className="mt-5 max-w-5xl text-[3.6rem] leading-[0.9] sm:text-8xl lg:text-[7.25rem]">
            <span className="rise rise-2 inline-block">New trucks.</span><br />
            <span className="rise rise-3 inline-block">Seasoned drivers.</span><br />
            <span className="rise rise-4 inline-block text-signal">Your lane.</span>
          </h1>
          <p className="rise rise-5 mt-6 max-w-xl text-lg text-paper/85">
            Dry van, reefer and power only. Round trips and lanes contracted with large freight brokers, across the {COMPANY.coverage}.
          </p>
          <div className="rise rise-5 mt-8 flex flex-wrap gap-3">
            <Link href="/brokers#quote" className="btn btn-signal">Get a Quote <Icon name="arrow" /></Link>
            <Link href="/drivers#apply" className="btn btn-line">Drive for MSA</Link>
          </div>
        </div>
        <dl className="wrap relative grid grid-cols-2 border-t border-paper/20 md:grid-cols-4">
          {[
            ['Equipment', 'DV · RF · PO'],
            ['Coverage', '48 states'],
            ['Yard', 'Fairless Hills, PA'],
            ['Office', 'Jamison, PA'],
          ].map(([k, v]) => (
            <div key={k} className="py-4 pr-4">
              <dt className="label text-paper/60">{k}</dt>
              <dd className="font-mono">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <TrustStrip />

      {/* 01 EQUIPMENT */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead
            n="01"
            label="Equipment"
            title={<>Three ways<br />to move it</>}
            lede="Our own tractors and trailers, all new, all dispatched from one yard. Pick the trailer, or bring your own."
          />
          <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {equipment.map((s, i) => (
              <Reveal key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group block">
                  <Photo name={s.photo} alt={s.photoAlt} sizes="(min-width: 768px) 33vw, 100vw" ratio="1 / 1" position={s.photoPos} className="zoom" />
                  <div className="card-rule mt-4 flex items-baseline justify-between gap-4 border-b-2 border-asphalt pb-3">
                    <h3 className="text-4xl group-hover:underline group-hover:decoration-signal group-hover:decoration-4 group-hover:underline-offset-4">
                      {s.name}
                    </h3>
                    <span className={`label ${s.accent === 'cold' ? 'text-[#2f6f95]' : 'text-concrete-dark'}`}>{s.code}-0{i + 1}</span>
                  </div>
                  <p className="mt-3 max-w-md text-asphalt/80">{s.lede}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 HOW WE WORK */}
      <section className="on-dark bg-asphalt py-20 text-paper md:py-28">
        <div className="wrap">
          <SectionHead
            dark
            n="02"
            label="How we work"
            title={<>Round trips.<br />Contracted lanes.</>}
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
                  <span className="label pt-1 text-signal">0{i + 1}</span>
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

      {/* 03 FLEET */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead n="03" label="Fleet" title={<>New iron,<br />kept that way</>} />
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <Photo name="fleet-04.jpg" alt="MSA Transportation unit 033, a new Volvo VNL, with a refrigerated trailer" sizes="(min-width: 768px) 66vw, 100vw" ratio="16 / 9" position="45% 62%" className="zoom" />
          </Reveal>
          <Reveal className="wrap md:col-span-4 md:pl-0">
            <Photo name="fleet-02.jpg" alt="MSA Transportation unit 999 with dry van trailer MSA3026" sizes="(min-width: 768px) 33vw, 100vw" ratio="4 / 3" position="55% 68%" className="zoom" />
            <Manifest
              className="mt-6"
              rows={[
                ['Tractors', countNew(PLACEHOLDERS.TRUCK_COUNT)],
                ['Trailers', countNew(PLACEHOLDERS.TRAILER_COUNT)],
                ['Types', 'Dry van · Reefer'],
                ['Home base', 'Fairless Hills, PA'],
              ]}
            />
            <Link href="/fleet" className="btn btn-line mt-6">See the fleet <Icon name="arrow" /></Link>
          </Reveal>
        </div>
      </section>

      {/* 04 DRIVERS */}
      <section className="bg-paper-2 py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-5">
            <Photo name="driver-01.jpg" alt="MSA Transportation driver beside a truck" sizes="(min-width: 768px) 40vw, 100vw" ratio="4 / 5" className="zoom" fallback={<HiringSign />} />
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <SectionHead n="04" label="Drivers" title={<>Drive new.<br />Get home.</>} />
            <p className="mt-6 text-lg text-asphalt/80">
              Our drivers have many years on the road, and we keep it that way: new equipment, planned round trips and a dispatcher who picks up the phone.
            </p>
            <Manifest
              className="mt-8"
              rows={[
                ['Pay', PLACEHOLDERS.DRIVER_PAY],
                ['Home time', PLACEHOLDERS.HOME_TIME],
                ['Equipment', 'New trucks and trailers'],
                ['Runs', 'Round trips · Regional · OTR'],
              ]}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/drivers#apply" className="btn btn-ink">Apply now <Icon name="arrow" /></Link>
              <Link href="/drivers" className="btn btn-line">Driver details</Link>
            </div>
          </div>
        </div>
      </section>

      <Testimonials n="05" />
      <CtaBand />
    </>
  )
}
