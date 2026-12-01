import type { Metadata } from 'next'
import { buildPublicMetadata } from '@/lib/seo/metadata'
import { SubpageShell } from '@/components/landing/subpage-shell'
import { PricingSection } from '@/components/landing/pricing-section'
import { WaitlistSection } from '@/components/landing/waitlist-section'

export const metadata: Metadata = buildPublicMetadata({
  title: 'Pricing — Starter, Growth & Custom Plans',
  description:
    'Transparent INR pricing for Parsona early-access teams: Starter (₹1,499/mo), Growth (₹4,999/mo), and Custom plans for agencies and multi-brand businesses.',
  path: '/pricing',
  keywords: [
    'Parsona pricing',
    'WhatsApp Business API pricing India',
    'WhatsApp CRM plans',
  ],
})

export default function PricingPage() {
  return (
    <SubpageShell>
      <PricingSection />
      <WaitlistSection />
    </SubpageShell>
  )
}
