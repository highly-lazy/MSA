'use client'

// First-visit attribution, kept for the browser session and sent with every lead.
const KEY = 'msa-attrib'

type Attribution = { referrer?: string; utmSource?: string; utmMedium?: string; utmCampaign?: string; landing?: string }

export function captureAttribution() {
  try {
    if (sessionStorage.getItem(KEY)) return
    const q = new URLSearchParams(location.search)
    const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : ''
    const a: Attribution = {
      referrer: ref || undefined,
      utmSource: q.get('utm_source') || undefined,
      utmMedium: q.get('utm_medium') || undefined,
      utmCampaign: q.get('utm_campaign') || undefined,
      landing: location.pathname,
    }
    sessionStorage.setItem(KEY, JSON.stringify(a))
  } catch {
    // storage blocked: leads still go out, just without attribution
  }
}

export function getAttribution(): Attribution {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}') as Attribution
  } catch {
    return {}
  }
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

// GA4: one event per lead type (lead_shipper / lead_driver / lead_general) plus
// the standard generate_lead event for conversions.
export function trackLead(type: 'SHIPPER' | 'DRIVER' | 'GENERAL') {
  window.gtag?.('event', `lead_${type.toLowerCase()}`, { lead_type: type })
  window.gtag?.('event', 'generate_lead', { lead_type: type })
}
