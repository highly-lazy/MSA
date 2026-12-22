import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap py-28">
      <p className="label text-concrete-dark">Error 404</p>
      <h1 className="mt-4 text-7xl md:text-9xl">Page not found</h1>
      <p className="mt-6 max-w-lg text-lg">The page you were looking for doesn&rsquo;t exist or has moved.</p>
      <div className="lane mt-10 w-48" aria-hidden="true" />
      <Link href="/" className="btn btn-ink mt-10">Back to home</Link>
    </section>
  )
}
