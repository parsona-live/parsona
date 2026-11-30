import React from 'react'
import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { MONO_FONT, ParsonaMark, SERIF_FONT } from './shared'

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Team inbox', href: '/#platform' },
      { label: 'Broadcasts', href: '/#platform' },
      { label: 'CRM', href: '/#platform' },
      { label: 'Flow builder', href: '/#automation' },
      { label: 'AI agents', href: '/#platform' },
    ],
  },
  {
    title: 'Channels',
    links: [
      { label: 'WhatsApp', href: '/#channels' },
      { label: 'Instagram', href: '/#channels' },
      { label: 'Facebook', href: '/#channels' },
      { label: 'Voice (soon)', href: '/#channels' },
    ],
  },
  {
    title: 'Legal & Company',
    links: [
      { label: 'About', href: '/#top' },
      { label: 'Contact', href: 'mailto:hello@parsona.live', external: true },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-[#262626] pt-16 pb-10">
      <div className="max-w-[1200px] mx-auto px-6 max-[720px]:px-4">
        <div className="grid grid-cols-[1.5fr_repeat(3,1fr)] max-[980px]:grid-cols-2 gap-10 max-[720px]:gap-x-6 max-[720px]:gap-y-8">
          <div className="min-w-0 max-[720px]:col-span-2">
            <Link
              href="/"
              className={`inline-flex items-center gap-2.5 ${SERIF_FONT} text-[22px] font-normal tracking-[-0.025em] text-white`}
            >
              <ParsonaMark variant="inverse" className="!rounded-full" />
              <span>Parsona</span>
            </Link>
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
      </div>
    </footer>
  )
}
