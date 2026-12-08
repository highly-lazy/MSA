import LegalPage from '@/components/LegalPage'
import { pageMeta } from '@/lib/seo'
import { COMPANY } from '@/lib/site'
import { SmsTerms } from '@/lib/smsTerms'

export const metadata = pageMeta({
  title: 'Privacy Policy',
  description: 'How MSA Transportation Inc. handles information sent through this website, including SMS consent.',
  path: '/privacy',
})

// DRAFT — have counsel review before launch.
export default function Privacy() {
  return (
    <LegalPage
      code="LGL-01"
      title="Privacy Policy"
      updated="December 8, 2026"
      sections={[
        {
          h: 'What we collect',
          body: (
            <>
              <p>When you send a quote request, driver application or message, we collect what you type into the form: for example your name, company, phone, email, city/state/ZIP, lane and freight details, or driving experience.</p>
              <p>With each form we also record, automatically: the page you sent it from, the site that referred you, campaign tags in the link you used (UTM parameters), whether you used a phone or a computer, the time, and your <strong>approximate location</strong> (city, state and country) as estimated from your IP address by our hosting provider. We do not record precise location.</p>
            </>
          ),
        },
        {
          h: 'How form data reaches us',
          body: (
            <>
              <p>Form submissions are sent to our internal team through <strong>Telegram</strong>, a messaging service, so dispatch and recruiting see them quickly. If Telegram is unavailable, the submission is emailed to us instead through an email delivery provider.</p>
              <p>The form is protected by Cloudflare Turnstile, which checks that a person, not a bot, is sending it. The site may use Google Analytics to count visits and form submissions.</p>
            </>
          ),
        },
        {
          h: 'How we use it',
          body: <p>Only to answer you: to quote freight, review driver applications, and contact you about your shipment, application or question.</p>,
        },
        {
          h: 'Sharing',
          body: (
            <p>We do not sell your personal information. We use the service providers named above to run this website and receive your messages, and we disclose information where the law requires it. SMS consent and phone numbers collected for SMS are never shared (see below).</p>
          ),
        },
        {
          id: 'sms',
          h: 'SMS messaging',
          body: (
            <>
              <p><strong>SMS consent is not shared with third parties.</strong></p>
              <p>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties or affiliates.</p>
              <SmsTerms />
            </>
          ),
        },
        {
          h: 'Storage in your browser',
          body: <p>We keep the page you first landed on and the campaign tags of your visit in your browser&rsquo;s session storage until you close the tab, so they can be sent with a form. We do not use advertising trackers.</p>,
        },
        {
          h: 'Your choices',
          body: (
            <p>To ask what we hold about you, or to have it deleted, email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or call {COMPANY.phone}. To stop text messages, reply STOP to any message.</p>
          ),
        },
      ]}
    />
  )
}
