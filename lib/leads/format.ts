import type { DriverLead, GeneralLead, Lead, LeadType, ShipperLead } from './schema'

// Server-side context for every lead.
export type LeadContext = {
  id: string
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

const PREFIX: Record<LeadType, string> = { SHIPPER: 'Q', DRIVER: 'D', GENERAL: 'G' }

// Reference shown in Telegram and to the visitor, e.g. Q-1218-1432-7F
// (type, month+day and time in New York, two random characters).
export function leadId(type: LeadType, now = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(now)
      .map((x) => [x.type, x.value]),
  )
  const rand = Math.random().toString(36).slice(2, 4).toUpperCase()
  return `${PREFIX[type]}-${p.month}${p.day}-${p.hour}${p.minute}-${rand}`
}

const LINE = '━━━━━━━━━━━━━━━━'

// "(215) 555-0100" -> "+1 215 555 0100", which Telegram makes tappable.
export function phoneOut(v?: string) {
  if (!v) return v
  const d = v.replace(/\D/g, '')
  const ten = d.length === 11 && d.startsWith('1') ? d.slice(1) : d
  return ten.length === 10 ? `+1 ${ten.slice(0, 3)} ${ten.slice(3, 6)} ${ten.slice(6)}` : v
}

const tag = (v: string) => '#' + v.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')

type Row = [label: string, value: unknown]
const rows = (list: Row[]) =>
  list
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${esc(k)}: <b>${esc(typeof v === 'boolean' ? (v ? 'Yes' : 'No') : v)}</b>`)
    .join('\n')

const section = (title: string, list: Row[]) => {
  const body = rows(list)
  return body ? `\n<b>${title}</b>\n${body}` : ''
}

const place = (city: string, st: string, zip: string) => `${city}, ${st} ${zip}`

export type Formatted = { text: string; buttons: { text: string; url: string }[] }

function shipper(l: ShipperLead): { top: string[]; body: string[]; entered: string; tags: string[]; buttons: Formatted['buttons'] } {
  const from = place(l.pickupCity, l.pickupState, l.pickupZip)
  const to = place(l.deliveryCity, l.deliveryState, l.deliveryZip)
  return {
    tags: ['#quote', tag(l.equipment), l.laneType === 'Recurring lane' ? '#recurring' : '#one_time', `#from_${l.pickupState}`, `#to_${l.deliveryState}`],
    top: [`🛣 <b>${esc(`${l.pickupCity}, ${l.pickupState} → ${l.deliveryCity}, ${l.deliveryState}`)}</b> · ${esc(l.equipment)}`],
    entered: `${from} → ${to}`,
    body: [
      section('👤 CONTACT', [
        ['Company', l.company],
        ['Name', l.name],
        ['Role', l.role],
        ['Phone', phoneOut(l.phone)],
        ['Email', l.email],
      ]),
      section('📦 LOAD', [
        ['Equipment', l.equipment],
        ['Temperature', l.temperature],
        ['Pickup', from],
        ['Delivery', to],
        ['Pickup date', l.pickupDate],
        ['Weight (lbs)', l.weight],
        ['Commodity', l.commodity],
        ['Lane', l.laneType],
      ]),
      l.notes ? `\n<b>📝 NOTES</b>\n${esc(l.notes)}` : '',
      section('✅ CONSENT', [['SMS', l.smsConsent]]),
    ],
    buttons: [
      {
        text: '🗺 Lane on Google Maps',
        url: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(to)}`,
      },
    ],
  }
}

function driver(l: DriverLead) {
  const home = place(l.homeCity, l.homeState, l.homeZip)
  return {
    tags: ['#driver', tag(l.cdlClass), tag(l.driveMode), `#home_${l.homeState}`, ...(l.experience.startsWith('No experience') ? ['#training'] : []), ...(l.reeferExperience === 'Yes' ? ['#reefer_exp'] : []), ...(l.violations === 'Yes' ? ['#check_record'] : [])],
    top: [`🚛 <b>${esc(l.name)}</b> · ${esc(l.cdlClass)} · ${esc(l.experience)} · ${esc(l.driveMode)}`],
    entered: home,
    body: [
      section('👤 CONTACT', [
        ['Name', l.name],
        ['Phone', phoneOut(l.phone)],
        ['Email', l.email],
        ['Home', home],
      ]),
      section('🪪 EXPERIENCE', [
        ['CDL', l.cdlClass],
        ['CDL type', l.cdlType],
        ['CDL-A experience', l.experience],
        ['Reefer experience', l.reeferExperience],
        ['Preferred run', l.preferredRun],
        ['Solo / team', l.driveMode],
        ['Pay preference', l.payType],
        ['Accidents/violations (3 yrs)', l.violations],
        ['Details', l.violationNotes],
        ['Earliest start', l.startDate],
      ]),
      section('✅ CONSENT', [
        ['Phone/email contact', l.contactConsent],
        ['SMS', l.smsConsent],
      ]),
    ],
    buttons: [] as Formatted['buttons'],
  }
}

function general(l: GeneralLead) {
  return {
    tags: ['#general', tag(l.subject)],
    top: [`💬 <b>${esc(l.subject)}</b> · ${esc(l.name)}`],
    entered: '—',
    body: [
      section('👤 CONTACT', [
        ['Name', l.name],
        ['Email', l.email],
        ['Phone', phoneOut(l.phone)],
      ]),
      `\n<b>📝 MESSAGE</b>\n${esc(l.message)}`,
      section('✅ CONSENT', [['SMS', l.smsConsent]]),
    ],
    buttons: [] as Formatted['buttons'],
  }
}

export function formatLead(lead: Lead, ctx: LeadContext): Formatted {
  const p = lead.type === 'SHIPPER' ? shipper(lead) : lead.type === 'DRIVER' ? driver(lead) : general(lead)

  const utm = [ctx.utm.source, ctx.utm.medium, ctx.utm.campaign].some(Boolean)
    ? `${ctx.utm.source || '-'} / ${ctx.utm.medium || '-'} / ${ctx.utm.campaign || '-'}`
    : undefined

  const text = [
    `<b>${HEADERS[lead.type]}</b>`,
    `🆔 <code>${esc(ctx.id)}</code> · ${esc(ctx.time)} ET`,
    p.tags.join(' '),
    LINE,
    ...p.top,
    LINE,
    ...p.body.filter(Boolean),
    section('📍 LOCATION &amp; SOURCE', [
      ['Entered', p.entered],
      ['Approx. IP location', ctx.ipLocation],
      ['Device', ctx.device],
      ['Page', ctx.pageUrl],
      ['Referrer', ctx.referrer || 'direct'],
      ['UTM (source/medium/campaign)', utm],
    ]),
  ].join('\n')

  // Telegram caps a message at 4096 characters.
  return { text: text.length > 4000 ? `${text.slice(0, 3990)}\n…(cut)` : text, buttons: p.buttons }
}

// Plain-text version for the email fallback.
export const toPlainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
