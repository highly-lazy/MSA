import data from '@/content/testimonials.json'
import Image from 'next/image'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

type Testimonial = {
  quote: string
  name: string
  title?: string
  company?: string
  rating?: number
  date?: string
  source?: string
  permission: boolean
  logo?: string
  logo_permission?: boolean
}

// Only entries with written permission are shown. With none, the section is
// not rendered at all. No Review/AggregateRating schema is emitted.
export default function Testimonials({ n = '06' }: { n?: string }) {
  const list = (data as Testimonial[]).filter((t) => t.permission === true && t.quote && t.name)
  if (list.length === 0) return null
  return (
    <section className="py-20 md:py-28">
      <div className="wrap">
        <SectionHead n={n} label="Word from the dock" title="What partners say" />
        <ul className="mt-12 grid gap-px bg-rule md:grid-cols-2">
          {list.map((t) => (
            <Reveal as="li" key={t.quote} className="bg-paper p-8">
              <figure>
                {typeof t.rating === 'number' && (
                  <p className="label text-concrete-dark" aria-label={`Rated ${t.rating} out of 5`}>
                    {'■'.repeat(t.rating)}<span className="opacity-30">{'■'.repeat(5 - t.rating)}</span>
                  </p>
                )}
                <blockquote className="mt-4 text-xl leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center justify-between gap-4">
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="label text-concrete-dark">{[t.title, t.company].filter(Boolean).join(' · ')}</span>
                  </span>
                  {t.logo && t.logo_permission === true && (
                    <Image src={t.logo} alt={`${t.company ?? ''} logo`} width={96} height={40} className="h-10 w-auto object-contain" />
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
