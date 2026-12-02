'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { DISPLAY_FONT, MONO_FONT } from './shared'
import { ParsonaLogo } from '@/components/ui/parsona-logo'

const PARSONA_LETTERS = ['P', 'A', 'R', 'S', 'O', 'N', 'A'] as const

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
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setSpotlight({ x, y, active: true })
  }

  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-[#262626] pt-16 pb-0 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 max-[720px]:px-4">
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
                className={`${MONO_FONT} font-medium text-[11px] tracking-[0.08em] uppercase text-[#71717A] mb-3.5`}
              >
                {col.title}
              </h4>
              <ul className="space-y-1">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {'external' in link && link.external ? (
                      <a
                        href={link.href}
                        className="block text-[#D4D4D8] text-[14px] py-1 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="block text-[#D4D4D8] text-[14px] py-1 hover:text-white transition-colors"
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
          className={`flex justify-between gap-3 flex-wrap mt-12 pt-6 border-t border-[#262626] ${MONO_FONT} text-[11.5px] leading-[1.5] text-[#71717A] max-[720px]:flex-col max-[720px]:gap-1.5`}
        >
          <span>© 2026 Parsona. All rights reserved.</span>
          <span>WhatsApp, Instagram and Facebook are trademarks of their respective owners.</span>
        </div>

        {/* Giant Full-Width PARSONA Watermark with Cursor Spotlight & Letter Hover */}
        <div
          ref={wordmarkRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
          aria-hidden="true"
          className="relative mt-8 pt-2 pb-4 select-none cursor-default"
        >
          {/* Base dim layer */}
          <div
            className={`${DISPLAY_FONT} flex items-center justify-between w-full text-[clamp(56px,15.5vw,210px)] font-black tracking-[-0.04em] leading-[0.84] text-[#1A1A1A]`}
          >
            {PARSONA_LETTERS.map((letter, idx) => (
              <span
                key={`base-${idx}`}
                className="inline-block transition-all duration-300 ease-out hover:text-white/90 hover:-translate-y-2"
              >
                {letter}
              </span>
            ))}
          </div>

          {/* Cursor-following spotlight reveal layer */}
          <div
            className={`${DISPLAY_FONT} pointer-events-none absolute inset-x-0 top-2 pb-4 flex items-center justify-between w-full text-[clamp(56px,15.5vw,210px)] font-black tracking-[-0.04em] leading-[0.84] text-transparent bg-clip-text transition-opacity duration-300 ${
              spotlight.active ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `radial-gradient(circle 220px at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.72) 0%, rgba(161,161,170,0.22) 45%, rgba(26,26,26,0) 75%)`,
            }}
          >
            {PARSONA_LETTERS.map((letter, idx) => (
              <span key={`glow-${idx}`} className="inline-block">
                {letter}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
