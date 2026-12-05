'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { MONO_FONT } from './shared'
import { ParsonaLogo } from '@/components/ui/parsona-logo'

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'How it works', href: '/features' },
      { label: 'Team inbox & CRM', href: '/features#platform' },
      { label: 'Flow builder & AI', href: '/features#automation' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
  {
    title: 'Channels',
    links: [
      { label: 'All channels', href: '/channels' },
      { label: 'WhatsApp Business API', href: '/channels#channels' },
      { label: 'Instagram & Facebook', href: '/channels#channels' },
      { label: 'Use cases', href: '/channels#use-cases' },
    ],
  },
  {
    title: 'Company & Legal',
    links: [
      { label: 'About Parsona', href: '/about' },
      { label: 'GitHub', href: 'https://github.com/parsona-live/parsona', external: true },
      { label: 'Contact', href: 'mailto:hello@parsona.live', external: true },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Data Policy', href: '/data-policy' },
    ],
  },
]

const FOOTER_LEGAL_LINES = [
  '© 2026 Parsona. All rights reserved.',
  'WhatsApp, Instagram and Facebook are trademarks of their respective owners.',
] as const

function FooterLegalRow({ className }: { className: string }) {
  return (
    <div className={`${MONO_FONT} ${className}`}>
      {FOOTER_LEGAL_LINES.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="relative bg-[#0A0A0A] text-white border-t border-[#262626] overflow-hidden">
      {/* Desktop: full-bleed scenic background with compact top dark fade (~80% smaller than before) */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none select-none absolute inset-0"
      >
        <Image
          src="/images/landing/footer-bg.webp"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-bottom"
        />
        {/* Tight top dark fade for upper text contrast without covering the palms & hills */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.52) 14%, rgba(10,10,10,0.16) 28%, rgba(10,10,10,0) 40%)',
          }}
        />
        {/* Subtle bottom scrim so lowest copyright line remains legible over water reflections */}
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              'linear-gradient(0deg, rgba(10,10,10,0.76) 0%, rgba(10,10,10,0.34) 55%, rgba(10,10,10,0) 100%)',
          }}
        />
      </div>

      {/* Top Links & Brand Grid */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 max-[720px]:px-4 pt-14 max-[720px]:pt-10 pb-6 md:pb-0">
        <div className="grid grid-cols-[1.5fr_repeat(3,1fr)] max-md:grid-cols-2 gap-10 max-md:gap-x-6 max-md:gap-y-7">
          <div className="min-w-0 max-[720px]:col-span-2">
            <ParsonaLogo href="/" mode="dark" />
            <p className="text-[#D4D4D8] mt-3.5 max-w-[300px] text-[14px] leading-[1.6] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              Business conversations on WhatsApp, Instagram, Facebook and soon voice — with inbox,
              CRM, campaigns and AI in one place.
            </p>

            <div
              className={`mt-5 flex flex-col gap-2 ${MONO_FONT} text-[12px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]`}
            >
              <a
                href="mailto:hello@parsona.live"
                className="inline-flex items-center gap-2 text-[#F4F4F5] hover:text-white transition-colors w-fit"
              >
                <Mail className="w-3.5 h-3.5 text-[#D4D4D8]" />
                <span>hello@parsona.live</span>
              </a>
              <a
                href="tel:+919111951752"
                className="inline-flex items-center gap-2 text-[#F4F4F5] hover:text-white transition-colors w-fit"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4D4D8]" />
                <span>+91 91119 51752</span>
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div
              key={col.title}
              className="min-w-0 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]"
            >
              <h4
                className={`${MONO_FONT} font-medium text-[11px] tracking-[0.08em] uppercase text-[#D4D4D8] mb-3.5`}
              >
                {col.title}
              </h4>
              <ul className="space-y-1">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {'external' in link && link.external ? (
                      <a
                        href={link.href}
                        className="block text-[#F4F4F5] text-[14px] py-1 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="block text-[#F4F4F5] text-[14px] py-1 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Desktop: Open scenic gap showcasing PARSONA artwork + houseboat */}
        <div aria-hidden="true" className="hidden md:block h-[200px] lg:h-[260px]" />

        {/* Desktop: Bottom-most legal & copyright row (no horizontal divider line) */}
        <FooterLegalRow className="hidden md:flex justify-between gap-3 flex-wrap pb-5 pt-4 text-[11.5px] leading-[1.5] text-[#F4F4F5] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]" />
      </div>

      {/* Mobile: Seamless full-width 16:9 artwork showcase with legal text pinned at the very bottom */}
      <div className="relative md:hidden w-full aspect-[16/10] min-h-[250px] flex flex-col justify-end overflow-hidden">
        <Image
          src="/images/landing/footer-bg.webp"
          alt=""
          fill
          unoptimized
          aria-hidden="true"
          sizes="100vw"
          className="pointer-events-none select-none object-cover object-bottom"
        />
        {/* Tight top fade matching #0A0A0A seamlessly with zero seam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14"
          style={{
            background:
              'linear-gradient(180deg, #0A0A0A 0%, rgba(10,10,10,0.55) 45%, rgba(10,10,10,0) 100%)',
          }}
        />
        {/* Subtle bottom scrim for lowest copyright row */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
          style={{
            background:
              'linear-gradient(0deg, rgba(10,10,10,0.82) 0%, rgba(10,10,10,0.4) 55%, rgba(10,10,10,0) 100%)',
          }}
        />
        <FooterLegalRow className="relative z-10 px-4 pb-4 pt-6 flex flex-col gap-1 text-[10.5px] leading-[1.45] text-[#F4F4F5] drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]" />
      </div>
    </footer>
  )
}
