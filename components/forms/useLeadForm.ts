'use client'

import { useState } from 'react'
import { validateLead, type FieldErrors, type LeadType } from '@/lib/leads/schema'
import { getAttribution, trackLead } from '@/lib/tracking'

export type Values = Record<string, string | boolean>
type Status = 'idle' | 'sending' | 'sent' | 'error'

export function useLeadForm(type: LeadType, initial: Values) {
  const [values, setValues] = useState<Values>(initial)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [ref, setRef] = useState('')
  const [token, setToken] = useState('')
  const [resetKey, setResetKey] = useState(0)

  const set = (name: string, value: string | boolean) => {
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors(({ [name]: _, ...rest }) => rest)
  }

  const focusFirstError = (errs: FieldErrors) => {
    const first = Object.keys(errs)[0]
    requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-form="${type}"] [name="${first}"]`)?.focus())
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const honeypot = (new FormData(e.currentTarget).get('website') as string) || ''
    const check = validateLead({ ...values, type })
    if (!check.ok) {
      setErrors(check.errors)
      focusFirstError(check.errors)
      return
    }
    setStatus('sending')
    setMessage('')
    const a = getAttribution()
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          type,
          website: honeypot,
          turnstileToken: token || undefined,
          pageUrl: location.href,
          referrer: a.referrer,
          utmSource: a.utmSource,
          utmMedium: a.utmMedium,
          utmCampaign: a.utmCampaign,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string; error?: string; errors?: FieldErrors }
      if (res.ok && data.ok) {
        setRef(data.id || '')
        setStatus('sent')
        trackLead(type)
        return
      }
      if (data.errors) {
        setErrors(data.errors)
        focusFirstError(data.errors)
      }
      setMessage(data.error || 'Please check the highlighted fields.')
      setStatus('error')
    } catch {
      setMessage('Network error.')
      setStatus('error')
    }
    setToken('')
    setResetKey((k) => k + 1)
  }

  return { values, set, errors, status, message, ref, onSubmit, setToken, resetKey }
}
