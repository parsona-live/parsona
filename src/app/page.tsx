import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { LandingPageView } from '@/components/landing/landing-page'
import { buildPublicMetadata, SITE_URL } from '@/lib/seo/metadata'

const TITLE = 'Parsona | WhatsApp, Instagram and Facebook conversations, automated'
const DESCRIPTION =
  'Parsona brings WhatsApp, Instagram and Facebook into one team inbox with broadcasts, a built-in CRM, a visual flow builder and AI agents.'

export const metadata: Metadata = {
  title: 'Parsona | WhatsApp, Instagram and Facebook conversations, automated',
  description: 'Parsona brings WhatsApp, Instagram and Facebook into one team inbox with broadcasts, a built-in CRM, a flow builder and AI agents.',
  ...buildPublicMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: '/',
    useAbsoluteTitle: true,
    keywords: [
      'Parsona',
      'WhatsApp Business API CRM',
      'WhatsApp automation',
      'Instagram DM automation',
      'Facebook Messenger CRM',
      'omnichannel team inbox',
      'AI WhatsApp agent',
      'WhatsApp broadcast software',
      'visual flow builder',
    ],
  }),
  icons: {
    icon: [{ url: '/icon', type: 'image/png', sizes: '48x48' }],
  },
}

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Parsona',
      alternateName: ['parsona.live', 'Parsona CRM'],
      url: SITE_URL,
    },
    {
      '@type': 'Organization',
      name: 'Parsona',
      url: SITE_URL,
      email: 'hello@parsona.live',
      logo: `${SITE_URL}/icon`,
      sameAs: ['https://github.com/parsona-live/parsona'],
    },
    {
      '@type': 'SiteNavigationElement',
      name: 'How it works',
      url: `${SITE_URL}/features`,
    },
    {
      '@type': 'SiteNavigationElement',
      name: 'Channels',
      url: `${SITE_URL}/channels`,
    },
    {
      '@type': 'SiteNavigationElement',
      name: 'Pricing',
      url: `${SITE_URL}/pricing`,
    },
    {
      '@type': 'SiteNavigationElement',
      name: 'About',
      url: `${SITE_URL}/about`,
    },
    {
      '@type': 'SiteNavigationElement',
      name: 'FAQ',
      url: `${SITE_URL}/faq`,
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Parsona',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: SITE_URL,
      description: DESCRIPTION,
      offers: [
        {
          '@type': 'Offer',
          name: 'Starter',
          price: '1499',
          priceCurrency: 'INR',
          description: '2,000 contacts, 1 official WhatsApp Business number, up to 3 team members.',
        },
        {
          '@type': 'Offer',
          name: 'Growth',
          price: '4999',
          priceCurrency: 'INR',
          description: '5,000 AI replies, 25,000 contacts, 3 WhatsApp numbers, Instagram & Facebook.',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'When does early access open, and how does the waitlist work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We onboard founding teams in weekly batches in the order they sign up. Joining the waitlist gives you priority workspace access, hands-on WhatsApp API setup support, and locked-in early-access pricing.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I need to pay or add a credit card to join the waitlist?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Joining the waitlist is completely free with zero commitment. You only pick a plan once your invite is ready and you have tested Parsona with your own team.',
          },
        },
        {
          '@type': 'Question',
          name: 'Will my existing WhatsApp Business number work with the official API?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Parsona connects through the official Meta WhatsApp Business API in about 10 minutes. You can bring an existing business number or set up a new one, with zero risk of unofficial-tool bans.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I review or edit AI replies before they go out to customers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. You choose per channel and per topic: AI draft suggestions only, automatic replies for FAQs like pricing and delivery, or full autopilot. A human teammate can take over any chat with one click.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are Instagram, Facebook, and the upcoming Voice agent all in one inbox?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. WhatsApp, Instagram DMs, story replies, comment-to-DM flows, and Facebook Messenger all land on one shared customer timeline from day one. Waitlist teams also get first access to Voice AI.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I bring in my existing contacts, product catalogue, or CRM data?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Upload a CSV or sync from your store or spreadsheet. Custom fields, tags, and order history are mapped automatically, and duplicates across channels are merged into one customer record.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is my business and customer data protected?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'All conversations and contact records are encrypted in transit and at rest, powered exclusively by official Meta APIs. Every plan includes role-based team access and audit logs, with regional hosting on Custom plans.',
          },
        },
      ],
    },
  ],
}

export default async function RootPage() {
  let user = null
  try {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    user = data?.user ?? null
  } catch {
    user = null
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <LandingPageView user={user} />
    </>
  )
}
