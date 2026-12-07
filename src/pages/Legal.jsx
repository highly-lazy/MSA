import { Link } from 'react-router-dom'
import { CONTACT, SITE_URL, SMS } from '../data/company'
import PageHero from '../components/PageHero'

// DRAFT legal copy. Have counsel review before launch and adjust to how the
// business actually handles data.
//
// Each section is { id?, h, body }, where body is a list of paragraphs; a
// nested array renders as a bullet list.
const smsTerms = [
  `${SMS.brand} offers an optional SMS program. You can opt in by checking the SMS consent box on a form on this website. Checking the box is not required to request a quote, apply or contact us.`,
  `Types of messages: ${SMS.campaignTypes}. We do not send marketing messages through this program.`,
  [
    'Message frequency may vary.',
    'Message and data rates may apply.',
    'To opt out at any time, text STOP. You will receive one confirmation message and no further messages after that.',
    `For assistance, text HELP or visit our website at ${SITE_URL}.`,
    `Visit ${SMS.privacyUrl} for Privacy Policy and ${SITE_URL}/terms for Terms of Service.`,
  ],
  'Carriers are not liable for delayed or undelivered messages.',
]

const DOCS = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      { h: 'Information we collect', body: ['When you submit a quote request, driver application or callback request, we collect the details you enter — such as your name, company, phone number, email address, lane and freight information, or driving experience.'] },
      { h: 'How we use it', body: ['We use this information only to respond to your request: to quote freight, evaluate driver applications and communicate with you about your shipment or application.'] },
      { h: 'Sharing', body: ['We do not sell your personal information. We may share it with service providers who help us run the business (for example email or form-handling tools) and where required by law. This does not include SMS consent or phone numbers collected for SMS, which are never shared (see below).'] },
      {
        id: 'sms',
        h: 'SMS messaging',
        body: [
          'SMS consent is not shared with third parties.',
          'No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties or affiliates.',
          ...smsTerms,
        ],
      },
      { h: 'Cookies & storage', body: ['This site uses minimal browser storage for small conveniences (for example remembering that you dismissed a prompt). It does not use advertising trackers.'] },
      { h: 'Your choices', body: [`To ask what we hold about you or to have it removed, contact us at ${CONTACT.email}. To stop text messages, reply STOP to any message.`] },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      { h: 'Use of this site', body: ['This website provides general information about MSA Transportation Inc and lets you request a quote or apply to drive. Content is provided as-is and may change without notice.'] },
      { h: 'Quotes & shipments', body: ['A quote request is not a booking. Rates, equipment and service are confirmed directly with our operations team, and shipments are governed by the written agreement or rate confirmation between the parties.'] },
      { h: 'Driver applications', body: ['Submitting an application does not guarantee employment or a contract. All drivers must meet applicable federal and company requirements.'] },
      { id: 'sms', h: 'SMS Terms & Conditions', body: [...smsTerms, 'SMS consent is not shared with third parties.'] },
      { h: 'Liability', body: ['To the fullest extent permitted by law, MSA Transportation Inc is not liable for losses arising from use of this website.'] },
      { h: 'Contact', body: [`Questions about these terms? Reach us at ${CONTACT.email} or ${CONTACT.phone}.`] },
    ],
  },
}

export default function Legal({ doc }) {
  const d = DOCS[doc]
  const other = doc === 'privacy' ? { to: '/terms#sms', label: 'SMS Terms & Conditions' } : { to: '/privacy', label: 'Privacy Policy' }

  return (
    <>
    <PageHero crumb={d.title} title={[d.title]} lede={`MSA Transportation Inc · ${CONTACT.address}`} />
    <section className="legal section section--light">
      <div className="container legal__inner">
        {d.sections.map(({ id, h, body }) => (
          <div key={h} id={id}>
            <h2>{h}</h2>
            {body.map((b, i) =>
              Array.isArray(b) ? (
                <ul key={i}>{b.map((li) => <li key={li}>{li}</li>)}</ul>
              ) : (
                <p key={i}>{b}</p>
              ),
            )}
          </div>
        ))}
        <p className="legal__see">See also: <Link to={other.to}>{other.label}</Link></p>
      </div>
    </section>
    </>
  )
}
