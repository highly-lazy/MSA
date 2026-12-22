import { z } from 'zod'

// Shared by the forms (client) and /api/lead (server).

const req = (label: string, max = 120) => z.string().trim().min(1, `${label} is required`).max(max)
const opt = (max = 200) => z.string().trim().max(max).optional().or(z.literal('')).transform((v) => v || undefined)
const state = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z]{2}$/, 'Use the 2-letter state code')
const zip = z.string().trim().regex(/^\d{5}(-\d{4})?$/, 'Enter a 5-digit ZIP')
const phone = z
  .string()
  .trim()
  .refine((v) => v.replace(/\D/g, '').length >= 10, 'Enter a phone number with area code')
  .pipe(z.string().max(30))
const email = z.string().trim().email('Enter a valid email').max(160)
const yesNo = z.enum(['Yes', 'No'])
const checkbox = z
  .union([z.boolean(), z.literal('on'), z.literal('true'), z.literal('false')])
  .optional()
  .transform((v) => v === true || v === 'on' || v === 'true')

export const EQUIPMENT = ['Dry Van', 'Reefer', 'Power Only'] as const
export const ROLES = ['Shipper', 'Broker', '3PL'] as const
export const LANE_TYPES = ['One-time load', 'Recurring lane'] as const
export const CDL_CLASSES = ['Class A', 'Class B', 'Learner permit'] as const
export const EXPERIENCE = ['No experience (need training)', 'Less than 1 year', '1-2 years', '3-5 years', '6-10 years', '10+ years'] as const
export const RUNS = ['Round trip', 'Regional', 'OTR'] as const
export const DRIVE_MODES = ['Solo', 'Team'] as const
export const PAY_TYPES = ['Per mile', 'Percentage of gross', 'Not sure yet'] as const
export const CDL_TYPES = ['Domiciled', 'Non-domiciled'] as const
export const SUBJECTS = ['General', 'Partnership', 'Billing', 'Other'] as const

export const shipperSchema = z
  .object({
    type: z.literal('SHIPPER'),
    company: req('Company name'),
    name: req('Contact name'),
    email,
    phone,
    role: z.enum(ROLES),
    equipment: z.enum(EQUIPMENT, { message: 'Choose equipment' }),
    pickupCity: req('Pickup city', 80),
    pickupState: state,
    pickupZip: zip,
    deliveryCity: req('Delivery city', 80),
    deliveryState: state,
    deliveryZip: zip,
    pickupDate: opt(20),
    weight: z
      .string()
      .trim()
      .max(12)
      .optional()
      .refine((v) => !v || /^\d[\d,]*$/.test(v), 'Weight in lbs, numbers only'),
    commodity: opt(120),
    temperature: opt(40),
    laneType: z.enum(LANE_TYPES),
    notes: opt(1500),
    smsConsent: checkbox,
  })
  .transform((v) => ({ ...v, temperature: v.equipment === 'Reefer' ? v.temperature : undefined }))

export const driverSchema = z
  .object({
    type: z.literal('DRIVER'),
    name: req('Full name'),
    phone,
    email: email.optional().or(z.literal('')).transform((v) => v || undefined),
    homeCity: req('Home city', 80),
    homeState: state,
    homeZip: zip,
    cdlClass: z.enum(CDL_CLASSES, { message: 'Choose your CDL class' }),
    experience: z.enum(EXPERIENCE, { message: 'Choose your experience' }),
    reeferExperience: yesNo,
    preferredRun: z.enum(RUNS),
    driveMode: z.enum(DRIVE_MODES),
    payType: z.enum(PAY_TYPES),
    cdlType: z.enum(CDL_TYPES),
    violations: yesNo,
    violationNotes: opt(800),
    startDate: opt(20),
    // Required: permission to contact the applicant about this application.
    contactConsent: checkbox.refine((v) => v, 'Please confirm we may contact you'),
    // Optional SMS opt-in (TCR rules: never a condition of applying).
    smsConsent: checkbox,
  })
  .transform((v) => ({ ...v, violationNotes: v.violations === 'Yes' ? v.violationNotes : undefined }))

export const generalSchema = z.object({
  type: z.literal('GENERAL'),
  name: req('Name'),
  email,
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .refine((v) => !v || v.replace(/\D/g, '').length >= 10, 'Enter a phone number with area code'),
  subject: z.enum(SUBJECTS),
  message: req('Message', 2500),
  smsConsent: checkbox,
})

// Context the browser adds to every lead. Server-side data (IP location,
// device, time) is added in /api/lead and never trusted from the client.
export const metaSchema = z.object({
  website: z.string().max(200).optional(), // honeypot: must stay empty
  turnstileToken: z.string().max(4096).optional(),
  pageUrl: z.string().max(500).optional(),
  referrer: z.string().max(500).optional(),
  utmSource: z.string().max(120).optional(),
  utmMedium: z.string().max(120).optional(),
  utmCampaign: z.string().max(120).optional(),
})

export const LEAD_SCHEMAS = { SHIPPER: shipperSchema, DRIVER: driverSchema, GENERAL: generalSchema } as const
export type LeadType = keyof typeof LEAD_SCHEMAS
export type ShipperLead = z.output<typeof shipperSchema>
export type DriverLead = z.output<typeof driverSchema>
export type GeneralLead = z.output<typeof generalSchema>
export type Lead = ShipperLead | DriverLead | GeneralLead
export type LeadMeta = z.output<typeof metaSchema>

export const isLeadType = (t: unknown): t is LeadType => typeof t === 'string' && t in LEAD_SCHEMAS

// field name -> first error message
export type FieldErrors = Record<string, string>

export function validateLead(input: Record<string, unknown>):
  | { ok: true; lead: Lead }
  | { ok: false; errors: FieldErrors } {
  if (!isLeadType(input.type)) return { ok: false, errors: { form: 'Unknown form type' } }
  const res = LEAD_SCHEMAS[input.type].safeParse(input)
  if (res.success) return { ok: true, lead: res.data }
  const errors: FieldErrors = {}
  for (const issue of res.error.issues) {
    const key = String(issue.path[0] ?? 'form')
    errors[key] ??= issue.message
  }
  return { ok: false, errors }
}
