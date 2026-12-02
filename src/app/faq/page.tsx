import type { Metadata } from 'next'
import { buildPublicMetadata } from '@/lib/seo/metadata'
import { SubpageShell } from '@/components/landing/subpage-shell'
import { FaqSection } from '@/components/landing/faq-section'
import { WaitlistSection } from '@/components/landing/waitlist-section'

export const metadata: Metadata = buildPublicMetadata({
  title: 'FAQ & Setup Guide',
  description:
    'Answers to common questions about Parsona early access, WhatsApp Business API onboarding, AI reply review controls, CRM data imports, and security.',
  path: '/faq',
  keywords: [
    'Parsona FAQ',
    'WhatsApp Business API onboarding',
    'Parsona help',
  ],
})

export default function FaqPage() {
  return (
    <SubpageShell>
      <FaqSection />
      <WaitlistSection />
    </SubpageShell>
  )
}
