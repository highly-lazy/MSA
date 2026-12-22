import type { Metadata } from 'next'
import fs from 'node:fs'
import path from 'node:path'
import { COMPANY, SITE_URL, isPlaceholder } from './site'

const OG = fs.existsSync(path.join(process.cwd(), 'public/images/og-image.jpg')) ? '/images/og-image.jpg' : '/og'

export function pageMeta({ title, description, path: p }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: p },
    openGraph: {
      type: 'website',
      url: `${SITE_URL}${p}`,
      siteName: COMPANY.name,
      title,
      description,
      images: [{ url: OG, width: 1200, height: 630, alt: `${COMPANY.name} truckload carrier` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG] },
  }
}

const postal = (a: { street: string; city: string; state: string; zip: string }) => ({
  '@type': 'PostalAddress',
  ...(isPlaceholder(a.street) ? {} : { streetAddress: a.street }),
  addressLocality: a.city,
  addressRegion: a.state,
  postalCode: a.zip,
  addressCountry: 'US',
})

// Organization + LocalBusiness for the office and the yard. No review markup.
export function jsonLd() {
  const org = `${SITE_URL}/#org`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: COMPANY.name,
        url: SITE_URL,
        logo: `${SITE_URL}/brand/msa-logo.png`,
        telephone: '+1-267-251-7878',
        email: COMPANY.email,
        address: [postal(COMPANY.office), postal(COMPANY.yard)],
        identifier: [
          { '@type': 'PropertyValue', name: 'USDOT', value: COMPANY.usdot },
          { '@type': 'PropertyValue', name: 'MC', value: COMPANY.mc },
        ],
        areaServed: { '@type': 'Country', name: 'United States' },
        knowsAbout: ['Dry van trucking', 'Refrigerated trucking', 'Power only trucking', 'Truckload freight'],
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_URL}/#office`,
        name: `${COMPANY.name} — Office`,
        parentOrganization: { '@id': org },
        url: SITE_URL,
        telephone: '+1-267-251-7878',
        address: postal(COMPANY.office),
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_URL}/#yard`,
        name: `${COMPANY.name} — Fairless Hills Yard`,
        parentOrganization: { '@id': org },
        url: `${SITE_URL}/about`,
        telephone: '+1-267-251-7878',
        address: postal(COMPANY.yard),
      },
    ],
  }
}
