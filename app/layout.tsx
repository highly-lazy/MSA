import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import Script from 'next/script'
import Attribution from '@/components/Attribution'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import MobileBar from '@/components/MobileBar'
import HolidayBanner from '@/components/HolidayBanner'
import { jsonLd, pageMeta } from '@/lib/seo'
import { seasonScript } from '@/lib/season'
import { SITE_URL } from '@/lib/site'
import './globals.css'

const display = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-barlow', display: 'swap' })
const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-sans', display: 'swap' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono', display: 'swap' })

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({
    title: 'MSA Transportation Inc. — Dry Van, Reefer & Power Only Truckload Carrier',
    description:
      'Asset-based truckload carrier from Fairless Hills, PA. New trucks and trailers, experienced drivers, round trips and lanes contracted with large freight brokers across the 48 contiguous states.',
    path: '/',
  }),
  title: {
    default: 'MSA Transportation Inc. — Dry Van, Reefer & Power Only Truckload Carrier',
    template: '%s | MSA Transportation Inc.',
  },
}

export const viewport: Viewport = { themeColor: '#111315' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so reveal animations only hide content when they can show it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script dangerouslySetInnerHTML={{ __html: seasonScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-50 bg-signal px-4 py-2 text-asphalt focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        <HolidayBanner />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <Attribution />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
