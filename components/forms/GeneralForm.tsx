'use client'

import { SUBJECTS } from '@/lib/leads/schema'
import { FormError, Honeypot, Input, Select, SmsConsent, Submit, Success, Textarea } from './Fields'
import Turnstile from './Turnstile'
import { useLeadForm } from './useLeadForm'

export default function GeneralForm() {
  const f = useLeadForm('GENERAL', { name: '', email: '', phone: '', subject: 'General', message: '', smsConsent: false })
  if (f.status === 'sent') return <Success who="our team" type="Message" refId={f.ref} />
  const p = { values: f.values, errors: f.errors, set: f.set }

  return (
    <form data-form="GENERAL" noValidate onSubmit={f.onSubmit} className="relative grid gap-6">
      <Honeypot />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input {...p} name="name" label="Name" required autoComplete="name" />
        <Input {...p} name="email" label="Email" type="email" required autoComplete="email" />
        <Input {...p} name="phone" label="Phone" type="tel" autoComplete="tel" inputMode="tel" />
        <Select {...p} name="subject" label="Subject" options={SUBJECTS} />
        <Textarea {...p} name="message" label="Message" required rows={6} className="sm:col-span-2" />
      </div>
      <SmsConsent {...p} />
      <Turnstile onToken={f.setToken} resetKey={f.resetKey} />
      <FormError message={f.message} />
      <div><Submit sending={f.status === 'sending'}>Send Message</Submit></div>
    </form>
  )
}
