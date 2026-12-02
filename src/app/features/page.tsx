import type { Metadata } from 'next'
import { buildPublicMetadata } from '@/lib/seo/metadata'
import { SubpageShell } from '@/components/landing/subpage-shell'
import { PlatformSection } from '@/components/landing/platform-section'
import { AutomationSection } from '@/components/landing/automation-section'
import { CtaSection } from '@/components/landing/cta-section'

export const metadata: Metadata = buildPublicMetadata({
  title: 'How It Works — Inbox, CRM, Flow Builder & AI Agents',
  description:
    'Explore how Parsona combines a shared WhatsApp/Instagram/Facebook team inbox, built-in CRM pipelines, broadcasts, visual flow automations, and AI agents.',
  path: '/features',
  keywords: [
    'Parsona features',
    'WhatsApp team inbox',
    'WhatsApp flow builder',
    'WhatsApp broadcasts',
    'AI customer support agent',
  ],
})

export default function FeaturesPage() {
  return (
    <SubpageShell>
      <PlatformSection />
      <AutomationSection />
      <CtaSection />
    </SubpageShell>
  )
}
