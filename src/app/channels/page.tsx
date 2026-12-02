import type { Metadata } from 'next'
import { buildPublicMetadata } from '@/lib/seo/metadata'
import { SubpageShell } from '@/components/landing/subpage-shell'
import { ChannelsSection } from '@/components/landing/channels-section'
import { UseCasesSection } from '@/components/landing/use-cases-section'
import { CtaSection } from '@/components/landing/cta-section'

export const metadata: Metadata = buildPublicMetadata({
  title: 'Channels — Official WhatsApp, Instagram & Facebook APIs',
  description:
    'Connect your official Meta WhatsApp Business API, Instagram DMs, story replies, and Facebook Messenger in one shared workspace built for teams.',
  path: '/channels',
  keywords: [
    'official WhatsApp Business API',
    'Instagram DM automation',
    'Facebook Messenger CRM',
    'omnichannel messaging',
  ],
})

export default function ChannelsPage() {
  return (
    <SubpageShell>
      <ChannelsSection />
      <UseCasesSection />
      <CtaSection />
    </SubpageShell>
  )
}
