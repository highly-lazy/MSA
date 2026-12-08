import PageHero from './PageHero'

export type LegalSection = { id?: string; h: string; body: React.ReactNode }

export default function LegalPage({ code, title, updated, sections }: { code: string; title: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero code={code} label="Legal" title={title} lede={`MSA Transportation Inc. · Last updated ${updated}`} />
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <nav aria-label="On this page" className="md:col-span-3">
          <ol className="label sticky top-28 space-y-2 text-concrete-dark">
            {sections.map((s, i) => (
              <li key={s.h}><a href={`#${s.id ?? `s${i}`}`} className="hover:text-asphalt">{String(i + 1).padStart(2, '0')} {s.h}</a></li>
            ))}
          </ol>
        </nav>
        <article className="prose-legal md:col-span-8 md:col-start-5">
          {sections.map((s, i) => (
            <section key={s.h} id={s.id ?? `s${i}`} className="scroll-mt-28">
              <h2>{s.h}</h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </>
  )
}
