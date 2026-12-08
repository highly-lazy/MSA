import type { MetadataRoute } from 'next'
import { SERVICES } from '@/lib/services'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/services', ...SERVICES.map((s) => `/services/${s.slug}`), '/brokers', '/drivers', '/fleet', '/about', '/contact', '/privacy', '/terms']
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'monthly', priority: p === '' ? 1 : 0.7 }))
}
