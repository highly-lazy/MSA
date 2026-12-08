import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import Manifest from '@/components/Manifest'
import PageHero from '@/components/PageHero'
import Reveal from '@/components/Reveal'
import SectionHead from '@/components/SectionHead'
import TrustStrip from '@/components/TrustStrip'
import ShipperForm from '@/components/forms/ShipperForm'
import { pageMeta } from '@/lib/seo'
import { COMPANY } from '@/lib/site'

export const metadata = pageMeta({
  title: 'For Freight Brokers & Shippers — Carrier Setup and Quotes',
  description:
    'Set up MSA Transportation Inc. as a carrier (USDOT 3498597, MC 1153963). W-9, COI and authority on request. Request a dry van, reefer or power only quote.',
  path: '/brokers',
})

const packet = `mailto:${COMPANY.email}?subject=${encodeURIComponent('Carrier packet request — MSA Transportation Inc.')}`

export default function Brokers() {
  return (
    <>
      <PageHero
        code="BRK"
        label="For brokers & shippers"
        title={<>Set us up.<br />Send the lane.</>}
        lede="An asset-based carrier with its own new trucks and trailers. We run contracted lanes for large freight brokers and take spot freight that fits our round trips."
        photo="dock-loading.jpg"
        photoAlt="MSA Transportation trailer backed into a loading dock"
      >
        <a href="#quote" className="btn btn-signal">Get a Quote <Icon name="arrow" /></a>
        <a href={packet} className="btn btn-line">Request carrier packet</a>
      </PageHero>
      <TrustStrip />

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead n="01" label="Carrier setup" title={<>Onboarding<br />paperwork</>} />
            <p className="mt-6 text-lg text-asphalt/80">
              Everything a broker setup team needs is available on request. Email us and we send the packet back.
            </p>
            <Manifest
              className="mt-8"
              rows={[
                ['Legal name', COMPANY.name],
                ['USDOT', COMPANY.usdot],
                ['MC', COMPANY.mc],
                ['W-9', 'Available on request'],
                ['Certificate of insurance', 'Available on request'],
                ['MC authority letter', 'Available on request'],
              ]}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={packet} className="btn btn-ink"><Icon name="doc" /> Email for packet</a>
              <a href={COMPANY.saferUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">FMCSA SAFER ↗</a>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHead n="02" label="Booking a lane" title="How to book" />
            <ol className="mt-8 border-t-2 border-asphalt">
              {[
                ['Send the lane', 'Origin, destination, equipment, dates and weight — the form below or a call.'],
                ['Get a rate', 'Dispatch confirms a rate and the truck.'],
                ['Tender', 'Send the rate confirmation; we confirm pickup.'],
                ['Make it recurring', 'Steady freight can become a contracted lane on our round trips.'],
              ].map(([h, p], i) => (
                <Reveal as="li" key={h} className="step grid grid-cols-[3rem_1fr] border-b border-rule py-5">
                  <span className="step-n label pt-1 text-concrete-dark">0{i + 1}</span>
                  <span>
                    <span className="font-display text-2xl font-bold uppercase">{h}</span>
                    <span className="mt-1 block text-asphalt/75">{p}</span>
                  </span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="quote" className="scroll-mt-20 bg-paper-2 py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead n="03" label="Quote" title={<>Request<br />a quote</>} />
            <p className="mt-6 text-asphalt/80">
              Required fields are marked <span className="text-[#b3261e]">*</span>. Prefer the phone?{' '}
              <a href={COMPANY.phoneHref} className="font-semibold underline">{COMPANY.phone}</a>
            </p>
          </div>
          <div className="lg:col-span-8">
            <ShipperForm />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
