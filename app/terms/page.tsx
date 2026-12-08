import LegalPage from '@/components/LegalPage'
import { pageMeta } from '@/lib/seo'
import { COMPANY } from '@/lib/site'
import { SmsTerms } from '@/lib/smsTerms'

export const metadata = pageMeta({
  title: 'Terms & Conditions and SMS Terms',
  description: 'Terms of use and SMS messaging terms for MSA Transportation Inc.',
  path: '/terms',
})

// DRAFT — have counsel review before launch.
export default function Terms() {
  return (
    <LegalPage
      code="LGL-02"
      title="Terms & Conditions"
      updated="December 8, 2026"
      sections={[
        { id: 'sms', h: 'SMS Terms & Conditions', body: <SmsTerms /> },
        { h: 'Use of this site', body: <p>This website gives general information about {COMPANY.name} and lets you request a quote, apply to drive or contact us. Content may change without notice.</p> },
        { h: 'Quotes & shipments', body: <p>A quote request is not a booking. Rates, equipment and service are confirmed directly with our dispatch, and shipments are governed by the rate confirmation or written agreement between the parties.</p> },
        { h: 'Driver applications', body: <p>Submitting an application does not guarantee employment or a contract. All drivers must meet federal and company requirements.</p> },
        { h: 'Liability', body: <p>To the fullest extent permitted by law, {COMPANY.name} is not liable for losses arising from use of this website.</p> },
        { h: 'Contact', body: <p>Questions about these terms: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or {COMPANY.phone}.</p> },
      ]}
    />
  )
}
