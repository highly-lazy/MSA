'use client'

import Link from 'next/link'
import { useId } from 'react'
import { isPlaceholder, PLACEHOLDERS, SHOW_PLACEHOLDERS, SMS } from '@/lib/site'
import Icon from '../Icon'
import Ph from '../Ph'
import type { Values } from './useLeadForm'

type Common = {
  name: string
  label: string
  values: Values
  errors: Record<string, string>
  set: (name: string, v: string | boolean) => void
  required?: boolean
  className?: string
}

function Wrap({ id, label, required, error, className = '', children }: { id: string; label: string; required?: boolean; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span aria-hidden="true" className="text-[#b3261e]"> *</span>}
      </label>
      {children}
      {error && <p id={`${id}-err`} className="field-error">{error}</p>}
    </div>
  )
}

export function Input({ name, label, values, errors, set, required, className, ...rest }: Common & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  const err = errors[name]
  return (
    <Wrap id={id} label={label} required={required} error={err} className={className}>
      <input
        id={id}
        name={name}
        className="input"
        required={required}
        aria-invalid={err ? true : undefined}
        aria-describedby={err ? `${id}-err` : undefined}
        value={String(values[name] ?? '')}
        onChange={(e) => set(name, e.target.value)}
        {...rest}
      />
    </Wrap>
  )
}

export function Textarea({ name, label, values, errors, set, required, className, ...rest }: Common & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  const err = errors[name]
  return (
    <Wrap id={id} label={label} required={required} error={err} className={className}>
      <textarea
        id={id}
        name={name}
        className="input"
        required={required}
        aria-invalid={err ? true : undefined}
        aria-describedby={err ? `${id}-err` : undefined}
        value={String(values[name] ?? '')}
        onChange={(e) => set(name, e.target.value)}
        {...rest}
      />
    </Wrap>
  )
}

export function Select({ name, label, values, errors, set, required, className, options, prompt }: Common & { options: readonly string[]; prompt?: string }) {
  const id = useId()
  const err = errors[name]
  return (
    <Wrap id={id} label={label} required={required} error={err} className={className}>
      <select
        id={id}
        name={name}
        className="input"
        required={required}
        aria-invalid={err ? true : undefined}
        aria-describedby={err ? `${id}-err` : undefined}
        value={String(values[name] ?? '')}
        onChange={(e) => set(name, e.target.value)}
      >
        {prompt && <option value="">{prompt}</option>}
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </Wrap>
  )
}

export function Check({ name, values, errors, set, required, children }: Omit<Common, 'label'> & { children: React.ReactNode }) {
  const id = useId()
  const err = errors[name]
  return (
    <div>
      <label htmlFor={id} className="check">
        <input
          id={id}
          name={name}
          type="checkbox"
          required={required}
          aria-invalid={err ? true : undefined}
          aria-describedby={err ? `${id}-err` : undefined}
          checked={Boolean(values[name])}
          onChange={(e) => set(name, e.target.checked)}
        />
        <span>{children}</span>
      </label>
      {err && <p id={`${id}-err`} className="field-error mt-1">{err}</p>}
    </div>
  )
}

// Optional SMS opt-in, worded for TCR / 10DLC. Never required.
export function SmsConsent(props: Omit<Common, 'label' | 'name'>) {
  return (
    <Check name="smsConsent" {...props}>
      By checking this box, you are agreeing to receive SMS messages from {SMS.brand}. This includes SMS messages for{' '}
      {SMS.campaignTypes}. Message frequency varies. Message and data rates may apply. See privacy policy at{' '}
      <Link href="/privacy#sms" className="underline underline-offset-2">{SMS.privacyUrl}</Link>. Message HELP for help.
      Reply STOP to any message to opt out. <span className="text-concrete-dark">(Optional)</span>
    </Check>
  )
}

// Hidden from people, visible to naive bots.
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}

export function Submit({ sending, children }: { sending: boolean; children: React.ReactNode }) {
  return (
    <button type="submit" disabled={sending} className="btn btn-signal w-full disabled:opacity-60 sm:w-auto">
      {sending ? 'Sending…' : children} {!sending && <Icon name="arrow" />}
    </button>
  )
}

export function FormError({ message }: { message: string }) {
  if (!message) return null
  return (
    <p role="alert" className="border-l-4 border-[#b3261e] bg-[#b3261e]/8 px-4 py-3 text-sm">
      {message} You can always call <a className="font-semibold underline" href="tel:+12672517878">(267) 251-7878</a>.
    </p>
  )
}

export function Success({ who, type, refId }: { who: string; type: string; refId?: string }) {
  const hours = PLACEHOLDERS.RESPONSE_HOURS
  return (
    <div role="status" className="border-2 border-asphalt bg-paper p-8">
      <p className="label text-concrete-dark">
        {type} · received{refId && <> · ref <span className="text-asphalt">{refId}</span></>}
      </p>
      <h3 className="mt-3 text-4xl">
        {isPlaceholder(hours) && !SHOW_PLACEHOLDERS ? (
          <>Thanks — {who} will be in touch shortly.</>
        ) : (
          <>Thanks — {who} will contact you within <Ph v={hours} /> business hours.</>
        )}
      </h3>
      <div className="lane mt-6 w-32" aria-hidden="true" />
      <p className="mt-6">Need us sooner? Call <a className="font-semibold underline" href="tel:+12672517878">(267) 251-7878</a>.</p>
    </div>
  )
}
