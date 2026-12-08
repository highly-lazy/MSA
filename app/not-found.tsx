import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap py-28">
      <p className="label text-concrete-dark"><span className="text-signal">404</span> / Wrong exit</p>
      <h1 className="mt-4 text-7xl md:text-9xl">Missed the turn.</h1>
      <p className="mt-6 max-w-lg text-lg">That page isn&rsquo;t on our route. Head back and pick another lane.</p>
      <div className="lane mt-10 w-48" aria-hidden="true" />
      <Link href="/" className="btn btn-ink mt-10">Back to home</Link>
    </section>
  )
}
