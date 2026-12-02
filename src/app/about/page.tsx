import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { buildPublicMetadata } from '@/lib/seo/metadata'
import { SubpageShell } from '@/components/landing/subpage-shell'
import {
  BlueprintFrame,
  BTN_PRIMARY,
  BTN_SECONDARY,
  SectionEyebrow,
  SERIF_FONT,
} from '@/components/landing/shared'
import { CtaSection } from '@/components/landing/cta-section'

export const metadata: Metadata = buildPublicMetadata({
  title: 'About Parsona — AI Communication & CRM Layer',
  description:
    'Learn how Parsona helps businesses automate WhatsApp, Instagram, and Facebook conversations with official Meta APIs, RAG AI agents, and DPDP-compliant security.',
  path: '/about',
  keywords: ['About Parsona', 'Parsona CRM', 'Parsona GitHub', 'Meta Business API CRM'],
})

export default function AboutPage() {
  return (
    <SubpageShell>
      <BlueprintFrame topBorder={false} className="py-20 max-[720px]:py-12 px-8 max-[720px]:px-4">
        <div className="max-w-[760px]">
          <SectionEyebrow label="About Parsona" />
          <h1
            className={`${SERIF_FONT} text-[clamp(36px,4.4vw,56px)] font-normal tracking-[-0.03em] leading-[1.06] text-[#0A0A0A]`}
          >
            The AI communication layer built on official Meta APIs.
          </h1>
          <p className="mt-5 text-[17px] text-[#52525B] leading-[1.65]">
            Parsona unifies WhatsApp Business API, Instagram DMs, and Facebook Messenger into one
            fast workspace. Instead of juggling browser extensions, spreadsheets, and disconnected
            chat tools, teams manage every customer conversation, CRM stage, broadcast campaign, and
            AI reply from a single source of truth.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/#waitlist" className={BTN_PRIMARY}>
              <span>Join the waitlist</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://github.com/parsona-live/parsona"
              target="_blank"
              rel="noopener noreferrer"
              className={BTN_SECONDARY}
            >
              <span>View on GitHub</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#E5E5E5] pt-10">
          <div className="rounded-[8px] border border-[#E5E5E5] bg-[#FAFAFA] p-6">
            <h2 className="text-[16px] font-semibold text-[#0A0A0A]">Official Meta APIs Only</h2>
            <p className="mt-2 text-[14px] text-[#52525B] leading-[1.6]">
              Connect your existing WhatsApp Business number, Instagram account, and Facebook Page
              directly through Meta&apos;s official Cloud APIs with zero risk of unofficial-tool
              bans.
            </p>
          </div>
          <div className="rounded-[8px] border border-[#E5E5E5] bg-[#FAFAFA] p-6">
            <h2 className="text-[16px] font-semibold text-[#0A0A0A]">
              AI Agents With Human Control
            </h2>
            <p className="mt-2 text-[14px] text-[#52525B] leading-[1.6]">
              Ground AI replies in your uploaded business profile and knowledge docs, choose draft
              assist or autopilot per topic, and hand off to a teammate in one click.
            </p>
          </div>
          <div className="rounded-[8px] border border-[#E5E5E5] bg-[#FAFAFA] p-6">
            <h2 className="text-[16px] font-semibold text-[#0A0A0A]">
              Built for Trust &amp; DPDP Compliance
            </h2>
            <p className="mt-2 text-[14px] text-[#52525B] leading-[1.6]">
              Conversations and credentials are encrypted in transit and at rest with role-based
              access controls, audit logs, and compliance with India&apos;s DPDP Act, 2023.
            </p>
          </div>
        </div>
      </BlueprintFrame>
      <CtaSection />
    </SubpageShell>
  )
}
