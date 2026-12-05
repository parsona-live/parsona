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

export function Footer() {
  return (
    <footer className="relative bg-[#0A0A0A] text-white border-t border-[#262626] pt-16 pb-0 overflow-hidden">
      {/* Scenic Parsona Artwork Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-[240px] sm:h-[340px] md:inset-0 md:h-full"
      >
        <Image
          src="/images/landing/footer-bg.webp"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, #0A0A0A 0%, rgba(10,10,10,0.78) 22%, rgba(10,10,10,0) 60%)',
          }}
        />
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #0A0A0A 0%, rgba(10,10,10,0.92) 38%, rgba(10,10,10,0.68) 54%, rgba(10,10,10,0.14) 72%, rgba(10,10,10,0) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 max-[720px]:px-4">
        <div className="grid grid-cols-[1.5fr_repeat(3,1fr)] max-[980px]:grid-cols-2 gap-10 max-[720px]:gap-x-6 max-[720px]:gap-y-8">
          <div className="min-w-0 max-[720px]:col-span-2">
            <ParsonaLogo href="/" mode="dark" />
            <p className="text-[#A1A1AA] mt-3.5 max-w-[300px] text-[14px] leading-[1.6]">
              Business conversations on WhatsApp, Instagram, Facebook and soon voice — with inbox,
              CRM, campaigns and AI in one place.
            </p>

            <div className={`mt-5 flex flex-col gap-2 ${MONO_FONT} text-[12px]`}>
              <a
                href="mailto:hello@parsona.live"
                className="inline-flex items-center gap-2 text-[#E4E4E7] hover:text-white transition-colors w-fit"
              >
                <Mail className="w-3.5 h-3.5 text-[#A1A1AA]" />
                <span>hello@parsona.live</span>
              </a>
              <a
                href="tel:+919111951752"
                className="inline-flex items-center gap-2 text-[#E4E4E7] hover:text-white transition-colors w-fit"
              >
                <Phone className="w-3.5 h-3.5 text-[#A1A1AA]" />
                <span>+91 91119 51752</span>
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="min-w-0">
              <h4
                className={`${MONO_FONT} font-medium text-[11px] tracking-[0.08em] uppercase text-[#A1A1AA] mb-3.5`}
              >
                {col.title}
              </h4>
              <ul className="space-y-1">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {'external' in link && link.external ? (
                      <a
                        href={link.href}
                        className="block text-[#E4E4E7] text-[14px] py-1 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="block text-[#E4E4E7] text-[14px] py-1 hover:text-white transition-colors"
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

        <div
          className={`flex justify-between gap-3 flex-wrap mt-12 pt-6 border-t border-white/15 ${MONO_FONT} text-[11.5px] leading-[1.5] text-[#D4D4D8] max-[720px]:flex-col max-[720px]:gap-1.5`}
        >
          <span>© 2026 Parsona. All rights reserved.</span>
          <span>WhatsApp, Instagram and Facebook are trademarks of their respective owners.</span>
        </div>

        {/* Open scenic band to showcase the footer PARSONA illustration */}
        <div aria-hidden="true" className="h-[200px] sm:h-[260px] md:h-[280px] lg:h-[320px]" />
      </div>
    </footer>
  )
}
