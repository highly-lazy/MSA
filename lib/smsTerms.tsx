import Link from 'next/link'
import { SITE_URL, SMS } from './site'

// SMS program terms, required for TCR / 10DLC registration. Shown on /terms and
// repeated in the Privacy Policy.
export function SmsTerms() {
  return (
    <>
      <p>
        {SMS.brand} offers an optional SMS program. You opt in by checking the SMS consent box on a form on this website. Checking the box is
        never required to request a quote, apply or contact us.
      </p>
      <p>
        <strong>Types of messages:</strong> {SMS.campaignTypes}. We do not send marketing messages through this program.
      </p>
      <ul>
        <li>Message frequency may vary.</li>
        <li>Message and data rates may apply.</li>
        <li>To opt out at any time, text STOP. You will receive one confirmation message and no further messages after that.</li>
        <li>
          For assistance, text HELP or visit our website at <a href={SITE_URL}>{SITE_URL}</a>.
        </li>
        <li>
          Visit <Link href="/privacy">{SMS.privacyUrl}</Link> for Privacy Policy and <Link href="/terms">{SMS.termsUrl}</Link> for Terms of Service.
        </li>
      </ul>
      <p>Carriers are not liable for delayed or undelivered messages.</p>
      <p><strong>SMS consent is not shared with third parties.</strong></p>
    </>
  )
}
