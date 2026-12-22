'use client'

import { useEffect } from 'react'
import { EQUIPMENT, LANE_TYPES, ROLES } from '@/lib/leads/schema'
import { FormError, Honeypot, Input, Select, SmsConsent, Submit, Success, Textarea } from './Fields'
import Turnstile from './Turnstile'
import { useLeadForm } from './useLeadForm'

const today = () => new Date().toLocaleDateString('en-CA') // YYYY-MM-DD, local

export default function ShipperForm() {
  const f = useLeadForm('SHIPPER', {
    company: '', name: '', email: '', phone: '', role: 'Shipper', equipment: '',
    pickupCity: '', pickupState: '', pickupZip: '', deliveryCity: '', deliveryState: '', deliveryZip: '',
    pickupDate: '', weight: '', commodity: '', temperature: '', laneType: 'One-time load', notes: '', smsConsent: false,
  })
  const { set } = f
  // /brokers?equipment=Reefer#quote (links from the service pages)
  useEffect(() => {
    const eq = new URLSearchParams(location.search).get('equipment')
    if (eq && (EQUIPMENT as readonly string[]).includes(eq)) set('equipment', eq)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  if (f.status === 'sent') return <Success who="dispatch" type="Quote request" refId={f.ref} />
  const p = { values: f.values, errors: f.errors, set: f.set }
  const v = f.values
  const from = [v.pickupCity, v.pickupState].filter(Boolean).join(', ') || 'ORIGIN'
  const to = [v.deliveryCity, v.deliveryState].filter(Boolean).join(', ') || 'DESTINATION'

  return (
    <form data-form="SHIPPER" noValidate onSubmit={f.onSubmit} className="relative grid gap-8">
      <Honeypot />
      {/* Live lane readout, like the header of a rate confirmation */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-y-2 border-asphalt py-3 text-sm font-semibold uppercase tracking-wide" aria-hidden="true">
        <span>{from}</span>
        <span className="lane h-[3px] min-w-12 flex-1" />
        <span>{to}</span>
        <span className="text-concrete-dark">· {String(v.equipment || 'equipment')}</span>
      </div>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="label mb-4 text-concrete-dark">A · Contact</legend>
        <Input {...p} name="company" label="Company name" required autoComplete="organization" />
        <Input {...p} name="name" label="Contact name" required autoComplete="name" />
        <Input {...p} name="email" label="Email" type="email" required autoComplete="email" />
        <Input {...p} name="phone" label="Phone" type="tel" required autoComplete="tel" inputMode="tel" />
        <Select {...p} name="role" label="I am a" options={ROLES} />
        <Select {...p} name="equipment" label="Equipment" required options={EQUIPMENT} prompt="Choose…" />
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-6">
        <legend className="label mb-4 text-concrete-dark">B · Lane</legend>
        <Input {...p} name="pickupCity" label="Pickup city" required className="sm:col-span-3" />
        <Input {...p} name="pickupState" label="State" required maxLength={2} placeholder="PA" className="sm:col-span-1" autoCapitalize="characters" />
        <Input {...p} name="pickupZip" label="ZIP" required inputMode="numeric" maxLength={10} className="sm:col-span-2 font-mono" />
        <Input {...p} name="deliveryCity" label="Delivery city" required className="sm:col-span-3" />
        <Input {...p} name="deliveryState" label="State" required maxLength={2} placeholder="GA" className="sm:col-span-1" autoCapitalize="characters" />
        <Input {...p} name="deliveryZip" label="ZIP" required inputMode="numeric" maxLength={10} className="sm:col-span-2 font-mono" />
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="label mb-4 text-concrete-dark">C · Load</legend>
        <Input {...p} name="pickupDate" label="Pickup date" type="date" min={today()} />
        <Input {...p} name="weight" label="Weight (lbs)" inputMode="numeric" placeholder="42,000" />
        <Input {...p} name="commodity" label="Commodity" />
        <Select {...p} name="laneType" label="One-time or recurring" options={LANE_TYPES} />
        {v.equipment === 'Reefer' && (
          <Input {...p} name="temperature" label="Temperature (°F)" placeholder="e.g. 34 continuous" className="sm:col-span-2" />
        )}
        <Textarea {...p} name="notes" label="Notes" className="sm:col-span-2" rows={4} />
      </fieldset>

      <SmsConsent {...p} />
      <Turnstile onToken={f.setToken} resetKey={f.resetKey} />
      <FormError message={f.message} />
      <div><Submit sending={f.status === 'sending'}>Get a Quote</Submit></div>
    </form>
  )
}
