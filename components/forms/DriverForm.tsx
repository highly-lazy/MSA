'use client'

import { CDL_CLASSES, CDL_TYPES, DRIVE_MODES, EXPERIENCE, PAY_TYPES, RUNS } from '@/lib/leads/schema'
import { Check, FormError, Honeypot, Input, Select, SmsConsent, Submit, Success, Textarea } from './Fields'
import Turnstile from './Turnstile'
import { useLeadForm } from './useLeadForm'

const today = () => new Date().toLocaleDateString('en-CA')

export default function DriverForm() {
  const f = useLeadForm('DRIVER', {
    name: '', phone: '', email: '', homeCity: '', homeState: '', homeZip: '',
    cdlClass: '', experience: '', reeferExperience: 'No', preferredRun: 'Round trip',
    driveMode: 'Solo', payType: 'Not sure yet', cdlType: 'Domiciled',
    violations: 'No', violationNotes: '', startDate: '', contactConsent: false, smsConsent: false,
  })
  if (f.status === 'sent') return <Success who="our team" type="Driver application" refId={f.ref} />
  const p = { values: f.values, errors: f.errors, set: f.set }

  return (
    <form data-form="DRIVER" noValidate onSubmit={f.onSubmit} className="relative grid gap-8">
      <Honeypot />
      <fieldset className="grid gap-4 sm:grid-cols-6">
        <legend className="label mb-4 text-concrete-dark">About you</legend>
        <Input {...p} name="name" label="Full name" required autoComplete="name" className="sm:col-span-6" />
        <Input {...p} name="phone" label="Phone" type="tel" required autoComplete="tel" inputMode="tel" className="sm:col-span-3" />
        <Input {...p} name="email" label="Email" type="email" autoComplete="email" className="sm:col-span-3" />
        <Input {...p} name="homeCity" label="Home city" required autoComplete="address-level2" className="sm:col-span-3" />
        <Input {...p} name="homeState" label="State" required maxLength={2} autoComplete="address-level1" className="sm:col-span-1" autoCapitalize="characters" />
        <Input {...p} name="homeZip" label="ZIP" required inputMode="numeric" maxLength={10} autoComplete="postal-code" className="sm:col-span-2 font-mono" />
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="label mb-4 text-concrete-dark">License &amp; experience</legend>
        <Select {...p} name="cdlClass" label="CDL class" required options={CDL_CLASSES} prompt="Choose…" />
        <Select {...p} name="experience" label="Years of CDL-A experience" required options={EXPERIENCE} prompt="Choose…" />
        <Select {...p} name="cdlType" label="CDL type" options={CDL_TYPES} />
        <Select {...p} name="driveMode" label="Solo or team" options={DRIVE_MODES} />
        <Select {...p} name="payType" label="Pay you prefer" options={PAY_TYPES} />
        <Select {...p} name="reeferExperience" label="Reefer experience" options={['Yes', 'No']} />
        <Select {...p} name="preferredRun" label="Preferred run" options={RUNS} />
        <Select {...p} name="violations" label="Accidents / violations, last 3 years" options={['No', 'Yes']} />
        <Input {...p} name="startDate" label="Earliest start date" type="date" min={today()} />
        {f.values.violations === 'Yes' && (
          <Textarea {...p} name="violationNotes" label="Tell us what happened" rows={3} className="sm:col-span-2" />
        )}
      </fieldset>

      <div className="grid gap-4">
        <Check {...p} name="contactConsent" required>
          I agree that MSA Transportation Inc. may contact me by phone or email about this application. <span aria-hidden="true" className="text-[#b3261e]">*</span>
        </Check>
        <SmsConsent {...p} />
      </div>
      <Turnstile onToken={f.setToken} resetKey={f.resetKey} />
      <FormError message={f.message} />
      <div><Submit sending={f.status === 'sending'}>Submit Application</Submit></div>
    </form>
  )
}
