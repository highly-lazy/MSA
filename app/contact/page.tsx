import Addresses from '@/components/Addresses'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import GeneralForm from '@/components/forms/GeneralForm'
import { pageMeta } from '@/lib/seo'
import { COMPANY } from '@/lib/site'

export const metadata = pageMeta({
  title: 'Contact MSA Transportation — Phone, Email, Addresses',
  description: 'Call MSA Transportation Inc. dispatch at (267) 251-7878 or send a message. Office in Jamison, PA; yard in Fairless Hills, PA.',
  path: '/contact',
})

export default function Contact() {
  return (
    <>
      <PageHero code="CNT" label="Contact" title={<>Talk to<br />dispatch</>} lede="Quotes go fastest through the quote form; drivers apply on the driver page. Everything else, send it here." />
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-concrete-dark">Phone</p>
            <a href={COMPANY.phoneHref} className="mt-2 flex items-center gap-3 font-display text-5xl font-extrabold hover:underline hover:decoration-signal">
              <Icon name="phone" size={32} /> {COMPANY.phone}
            </a>
            <p className="label mt-8 text-concrete-dark">Email</p>
            {/* TODO(owner): confirm this is the inbox for website inquiries. */}
            <a href={`mailto:${COMPANY.email}`} className="mt-2 flex items-center gap-3 font-mono text-lg hover:underline">
              <Icon name="mail" /> {COMPANY.email}
            </a>
            <div className="lane-thin my-10" aria-hidden="true" />
            <Addresses />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="text-5xl">Send a message</h2>
            <div className="lane mb-8 mt-4 w-24" aria-hidden="true" />
            <GeneralForm />
          </div>
        </div>
      </section>
    </>
  )
}
