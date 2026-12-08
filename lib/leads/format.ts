import type { DriverLead, GeneralLead, Lead, LeadType, ShipperLead } from './schema'

// Server-side context for every lead.
export type LeadContext = {
  ipLocation: string
  pageUrl?: string
  referrer?: string
  utm: { source?: string; medium?: string; campaign?: string }
  device: 'mobile' | 'desktop'
  time: string
}

// Telegram parse_mode HTML only needs these four escaped.
export const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export const HEADERS: Record<LeadType, string> = {
  SHIPPER: '🟨 NEW SHIPPER/BROKER QUOTE',
  DRIVER: '🟦 NEW DRIVER APPLICATION',
  GENERAL: '⬜ NEW GENERAL INQUIRY',
}

type Row = [label: string, value: unknown]
const rows = (list: Row[]) =>
  list
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `<b>${esc(k)}:</b> ${esc(typeof v === 'boolean' ? (v ? 'Yes' : 'No') : v)}`)
    .join('\n')

const place = (city: string, st: string, zip: string) => `${city}, ${st} ${zip}`

function shipperRows(l: ShipperLead): { lane: string; body: Row[]; entered: string } {
  const from = place(l.pickupCity, l.pickupState, l.pickupZip)
  const to = place(l.deliveryCity, l.deliveryState, l.deliveryZip)
  return {
    lane: `${l.pickupCity}, ${l.pickupState} → ${l.deliveryCity}, ${l.deliveryState} · ${l.equipment}`,
    entered: `Pickup ${from} → Delivery ${to}`,
    body: [
      ['Company', l.company],
      ['Contact', l.name],
      ['Role', l.role],
      ['Phone', l.phone],
      ['Email', l.email],
      ['Equipment', l.equipment],
      ['Temperature', l.temperature],
      ['Pickup', from],
      ['Delivery', to],
      ['Pickup date', l.pickupDate],
      ['Weight (lbs)', l.weight],
      ['Commodity', l.commodity],
      ['Lane type', l.laneType],
      ['Notes', l.notes],
      ['SMS consent', l.smsConsent],
    ],
  }
}

function driverRows(l: DriverLead): { body: Row[]; entered: string } {
  return {
    entered: `Home ${place(l.homeCity, l.homeState, l.homeZip)}`,
    body: [
      ['Name', l.name],
      ['Phone', l.phone],
      ['Email', l.email],
      ['Home', place(l.homeCity, l.homeState, l.homeZip)],
      ['CDL', l.cdlClass],
      ['CDL-A experience', l.experience],
      ['Reefer experience', l.reeferExperience],
      ['Preferred run', l.preferredRun],
      ['Accidents/violations (3 yrs)', l.violations],
      ['Details', l.violationNotes],
      ['Earliest start', l.startDate],
      ['OK to contact by phone', l.contactConsent],
      ['SMS consent', l.smsConsent],
    ],
  }
}

function generalRows(l: GeneralLead): { body: Row[]; entered: string } {
  return {
    entered: '—',
    body: [
      ['Name', l.name],
      ['Email', l.email],
      ['Phone', l.phone],
      ['Subject', l.subject],
      ['Message', l.message],
      ['SMS consent', l.smsConsent],
    ],
  }
}

export function formatLead(lead: Lead, ctx: LeadContext): string {
  const parts: string[] = [`<b>${HEADERS[lead.type]}</b>`]
  let entered = '—'
  let body: Row[]
  if (lead.type === 'SHIPPER') {
    const s = shipperRows(lead)
    parts.push(`<b>Lane:</b> ${esc(s.lane)}`)
    entered = s.entered
    body = s.body
  } else if (lead.type === 'DRIVER') {
    ;({ body, entered } = driverRows(lead))
  } else {
    ;({ body, entered } = generalRows(lead))
  }
  parts.push('', rows(body))

  const utm = [ctx.utm.source, ctx.utm.medium, ctx.utm.campaign].some(Boolean)
    ? `${ctx.utm.source || '-'} / ${ctx.utm.medium || '-'} / ${ctx.utm.campaign || '-'}`
    : undefined
  parts.push(
    '',
    '<b>📍 Location &amp; source</b>',
    rows([
      ['Entered location', entered],
      ['Approx. IP location', ctx.ipLocation],
      ['Page', ctx.pageUrl],
      ['Referrer', ctx.referrer || 'direct'],
      ['UTM (source/medium/campaign)', utm],
      ['Device', ctx.device],
      ['Time (ET)', ctx.time],
    ]),
  )
  const text = parts.join('\n')
  // Telegram caps a message at 4096 characters.
  return text.length > 4000 ? `${text.slice(0, 3990)}\n…(cut)` : text
}

// Plain-text version for the email fallback.
export const toPlainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
