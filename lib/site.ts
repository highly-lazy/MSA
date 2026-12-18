// ---------------------------------------------------------------------------
// MSA Transportation Inc. — single source of truth for company facts.
// Only confirmed facts live here. Anything unknown is a {{PLACEHOLDER}}
// (see PLACEHOLDERS below and the list in README.md). Never invent values.
// ---------------------------------------------------------------------------

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.msatransportinc.com').replace(/\/$/, '')

export const COMPANY = {
  name: 'MSA Transportation Inc.',
  shortName: 'MSA Transportation',
  phone: '(267) 251-7878',
  phoneHref: 'tel:+12672517878',
  // Confirmed by the owner (Nov 2026). The site domain is msatransportinc.com; mail runs on msatransport.com.
  email: 'info@msatransport.com',
  // Public FMCSA record.
  usdot: '3498597',
  mc: '1153963',
  saferUrl:
    'https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=3498597',
  office: {
    label: 'Office',
    street: '2004 Carmel Dr',
    city: 'Jamison',
    state: 'PA',
    zip: '18929',
  },
  yard: {
    label: 'Yard',
    // TODO(owner): street address of the Fairless Hills yard.
    street: '{{YARD_STREET_ADDRESS}}',
    city: 'Fairless Hills',
    state: 'PA',
    zip: '19030',
  },
  equipment: ['Dry Van', 'Reefer', 'Power Only'] as const,
  coverage: '48 contiguous states',
} as const

// Values the owner still has to supply. They render visibly marked on the page
// (see <Ph>) so nothing made-up can go live unnoticed.
export const PLACEHOLDERS = {
  TRUCK_COUNT: '{{TRUCK_COUNT}}',
  TRAILER_COUNT: '{{TRAILER_COUNT}}',
  RESPONSE_HOURS: '{{RESPONSE_HOURS}}',
  DRIVER_PAY: '{{DRIVER_PAY}}',
  HOME_TIME: '{{HOME_TIME}}',
  MIN_EXPERIENCE: '{{MIN_CDL_A_YEARS}}',
  INSURANCE_AUTO: '{{AUTO_LIABILITY_LIMIT}}',
  INSURANCE_CARGO: '{{CARGO_INSURANCE_LIMIT}}',
  REEFER_RANGE: '{{REEFER_TEMP_RANGE}}',
} as const

export const isPlaceholder = (v: string) => /\{\{.+\}\}/.test(v)

// Unfilled placeholders are marked on the page in development only. On the
// live site they are left out, so visitors never see "{{...}}".
export const SHOW_PLACEHOLDERS = process.env.NODE_ENV !== 'production'

// "{{TRUCK_COUNT}}" -> "New"; "12" -> "12, new"
export const countNew = (v: string) => (isPlaceholder(v) ? 'New' : `${v}, new`)

export const addressLine = (a: { street: string; city: string; state: string; zip: string }) =>
  `${isPlaceholder(a.street) ? '' : `${a.street}, `}${a.city}, ${a.state} ${a.zip}`

export const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/brokers', label: 'Brokers & Shippers' },
  { href: '/drivers', label: 'Drive for MSA' },
  { href: '/fleet', label: 'Fleet' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const

// SMS program (TCR / 10DLC registration). Used by the consent checkbox, the
// Privacy Policy and the SMS Terms so the wording always matches.
export const SMS = {
  brand: 'MSA Transportation Inc.',
  campaignTypes:
    'customer care, quote follow-ups, load and delivery status updates, and driver application updates',
  privacyUrl: `${SITE_URL}/privacy`,
  termsUrl: `${SITE_URL}/terms`,
}
