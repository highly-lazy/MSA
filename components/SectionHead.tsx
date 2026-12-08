import Reveal from './Reveal'

// "01 / EQUIPMENT" + heading. Left-aligned on purpose.
export default function SectionHead({
  n,
  label,
  title,
  lede,
  as: Tag = 'h2',
  dark,
}: {
  n: string
  label: string
  title: React.ReactNode
  lede?: React.ReactNode
  as?: 'h1' | 'h2'
  dark?: boolean
}) {
  return (
    <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <p className={`label mb-4 ${dark ? 'text-concrete-light' : 'text-concrete-dark'}`}>
          <span className="text-signal">{n}</span> / {label}
        </p>
        <Tag className="text-5xl md:text-7xl">{title}</Tag>
      </div>
      {lede && <p className={`md:col-span-5 md:pb-2 text-lg ${dark ? 'text-paper/80' : 'text-asphalt/80'}`}>{lede}</p>}
    </Reveal>
  )
}
