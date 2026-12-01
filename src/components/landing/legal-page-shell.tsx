'use client'

import React from 'react'
import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import './landing-theme.css'
import { MONO_FONT, SectionEyebrow, SERIF_FONT } from './shared'
import { Navbar } from './navbar'
import { Footer } from './footer'

export interface LegalSection {
  id: string
  title: string
  content: React.ReactNode
}

interface LegalPageShellProps {
  activePath: '/privacy' | '/terms' | '/data-policy'
  badgeLabel: string
  badgeBgClass?: string
  badgeDotClass?: string
  title: string
  subtitle: string
  lastUpdated: string
  effectiveNote: string
  highlights: Array<{ label: string; value: string }>
  sections: LegalSection[]
}

const LEGAL_NAV = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
  { href: '/data-policy', label: 'Personal Data & IT Law' },
] as const

export function LegalPageShell({
  activePath,
  badgeLabel,
  title,
  subtitle,
  lastUpdated,
  effectiveNote,
  highlights,
  sections,
}: LegalPageShellProps) {
  return (
    <div className="landing-page-root w-full min-h-screen bg-white text-[#0A0A0A] [font-family:var(--font-body)] text-[16px] leading-[1.6] antialiased overflow-x-clip">
      <Navbar />

      <main className="max-w-[1200px] mx-auto px-6 max-[720px]:px-4 pt-10 pb-20 max-[720px]:pt-8 max-[720px]:pb-14">
        {/* Legal Document Switcher */}
        <nav
          aria-label="Legal documents"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-8 mb-8 border-b border-[#E5E5E5]"
        >
          {LEGAL_NAV.map((item) => {
            const isActive = item.href === activePath
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-[6px] text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#0A0A0A] text-white'
                    : 'bg-[#FAFAFA] border border-[#E5E5E5] text-[#52525B] hover:text-[#0A0A0A] hover:bg-[#F4F4F5]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Hero Header */}
        <div className="max-w-[820px]">
          <SectionEyebrow label={badgeLabel} />

          <h1
            className={`${SERIF_FONT} text-[clamp(34px,4.2vw,52px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#0A0A0A]`}
          >
            {title}
          </h1>

          <p className="mt-4 text-[16.5px] max-[720px]:text-[15.5px] text-[#52525B] leading-[1.65] text-pretty">
            {subtitle}
          </p>

          <div
            className={`mt-5 flex items-center gap-2.5 flex-wrap ${MONO_FONT} text-[11.5px] text-[#52525B]`}
          >
            <span className="px-2.5 py-1 rounded-[6px] bg-[#FAFAFA] border border-[#E5E5E5] text-[#0A0A0A]">
              Last updated: {lastUpdated}
            </span>
            <span className="px-2.5 py-1 rounded-[6px] bg-[#FAFAFA] border border-[#E5E5E5]">
              Jurisdiction: Republic of India
            </span>
            <span className="text-[#71717A]">{effectiveNote}</span>
          </div>
        </div>

        {/* Summary Highlights Bar */}
        <div className="mt-9 grid grid-cols-3 max-[720px]:grid-cols-1 gap-4">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[8px] px-5 py-4"
            >
              <small
                className={`block ${MONO_FONT} text-[11px] uppercase tracking-[0.08em] text-[#71717A] mb-1`}
              >
                {h.label}
              </small>
              <b className="block text-[14.5px] font-semibold text-[#0A0A0A] leading-[1.4]">
                {h.value}
              </b>
            </div>
          ))}
        </div>

        {/* Content Grid: Sticky TOC + Document Body */}
        <div className="mt-10 grid grid-cols-[260px_minmax(0,1fr)] max-[960px]:grid-cols-1 gap-8 items-start">
          {/* Sticky TOC */}
          <aside className="sticky top-[88px] max-[960px]:static bg-[#FAFAFA] border border-[#E5E5E5] rounded-[8px] p-5">
            <h2
              className={`${MONO_FONT} text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0A] mb-3`}
            >
              On this page
            </h2>
            <ol className="space-y-1 text-[13.5px]">
              {sections.map((section, idx) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex items-start gap-2.5 py-1 text-[#52525B] hover:text-[#0A0A0A] transition-colors"
                  >
                    <span className={`${MONO_FONT} text-[11px] text-[#71717A] mt-[2px] shrink-0`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-[1.4]">{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>

            <div className="mt-5 pt-4 border-t border-[#E5E5E5] text-[12.5px] text-[#52525B]">
              <p className="font-semibold text-[#0A0A0A] mb-1.5">Questions or legal notice?</p>
              <a
                href="mailto:hello@parsona.live"
                className={`inline-flex items-center gap-1.5 ${MONO_FONT} text-[12px] text-[#0A0A0A] hover:underline`}
              >
                <Mail className="w-3.5 h-3.5 text-[#71717A]" />
                <span>hello@parsona.live</span>
              </a>
              <a
                href="tel:+919111951752"
                className={`flex items-center gap-1.5 ${MONO_FONT} text-[12px] text-[#0A0A0A] hover:underline mt-1`}
              >
                <Phone className="w-3.5 h-3.5 text-[#71717A]" />
                <span>+91 91119 51752</span>
              </a>
            </div>
          </aside>

          {/* Main Document Card */}
          <div className="bg-white border border-[#E5E5E5] rounded-[8px] p-8 max-[720px]:p-5 space-y-9">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className={idx > 0 ? 'pt-8 border-t border-[#E5E5E5]' : ''}
              >
                <div className="flex items-baseline gap-3 mb-3">
                  <span
                    className={`${MONO_FONT} text-[11.5px] font-medium px-2 py-0.5 rounded-[4px] bg-[#F4F4F5] border border-[#E5E5E5] text-[#0A0A0A] shrink-0`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2
                    className={`${SERIF_FONT} text-[24px] max-[720px]:text-[21px] font-normal tracking-[-0.02em] leading-[1.2] text-[#0A0A0A]`}
                  >
                    {section.title}
                  </h2>
                </div>
                <div className="space-y-3.5 text-[15px] text-[#3F3F46] leading-[1.7] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-[#0A0A0A] [&_strong]:font-semibold">
                  {section.content}
                </div>
              </section>
            ))}

            {/* Grievance & Contact Footer Card inside Document */}
            <div className="mt-8 bg-[#0A0A0A] text-white rounded-[8px] p-6 border border-[#262626]">
              <span
                className={`inline-block ${MONO_FONT} text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA] mb-2`}
              >
                Grievance Officer &amp; Contact (India)
              </span>
              <h3 className={`${SERIF_FONT} text-[22px] font-normal tracking-[-0.02em] text-white`}>
                Parsona Privacy &amp; Compliance Desk
              </h3>
              <p className="text-[#A1A1AA] text-[14px] mt-1.5 leading-[1.6]">
                In accordance with the Information Technology Act, 2000 (and rules thereunder) and
                the Digital Personal Data Protection Act, 2023, any privacy request, data deletion
                request, or legal grievance may be directed to our Grievance Officer:
              </p>
              <div className={`mt-4 flex gap-5 flex-wrap ${MONO_FONT} text-[12.5px]`}>
                <a
                  href="mailto:hello@parsona.live"
                  className="inline-flex items-center gap-1.5 text-[#E4E4E7] hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#A1A1AA]" />
                  <span>hello@parsona.live</span>
                </a>
                <a
                  href="tel:+919111951752"
                  className="inline-flex items-center gap-1.5 text-[#E4E4E7] hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A1A1AA]" />
                  <span>+91 91119 51752</span>
                </a>
              </div>
              <p className="text-[#71717A] text-[12.5px] mt-3">
                We acknowledge grievances within 24 hours and strive to resolve them within 15 days
                (and no later than the statutory period prescribed under Indian law).
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
