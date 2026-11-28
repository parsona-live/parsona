'use client'

import React from 'react'
import Image from 'next/image'
import {
  BlueprintFrame,
  BTN_PRIMARY,
  BTN_SECONDARY,
  DISPLAY_FONT,
  SectionEyebrow,
  SERIF_FONT,
} from './shared'
import { FadeUp } from './motion'

interface IntegrationItem {
  name: string
  logo: React.ReactNode
}

const INTEGRATIONS: IntegrationItem[] = [
  {
    name: 'WhatsApp API',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
        <path d="M12.03 2a9.95 9.95 0 0 0-8.46 15.22L2 22l4.93-1.54A9.96 9.96 0 1 0 12.03 2Zm5.8 14.12c-.25.7-1.44 1.34-1.99 1.41-.51.07-1.15.1-1.86-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.22-1.62-1.22-3.09s.77-2.19 1.04-2.49c.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="ig-int" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="50%" stopColor="#DD2A7B" />
            <stop offset="100%" stopColor="#8134AF" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig-int)" />
        <rect x="6.2" y="6.2" width="11.6" height="11.6" rx="3.4" stroke="#FFFFFF" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="2.7" stroke="#FFFFFF" strokeWidth="1.7" />
        <circle cx="15.4" cy="8.6" r="0.9" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Messenger',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="#0084FF" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.9 1.44 5.49 3.7 7.18V22l3.4-1.87c.91.25 1.88.39 2.9.39 5.52 0 10-4.14 10-9.27S17.52 2 12 2Zm1 12.46-2.55-2.72-4.98 2.72 5.48-5.82 2.61 2.72 4.92-2.72-5.48 5.82Z" />
      </svg>
    ),
  },
  {
    name: 'Voice AI',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#7C3AED" />
        <path d="M7.5 10v4M10.5 7.5v9M13.5 9v6M16.5 10.5v3" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Shopify',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M17.8 6.4c0-.1-.1-.2-.2-.2h-1.8c-.2-.9-.9-2.2-2.2-2.2-.3 0-.6.1-.8.2-.4-.5-1-.8-1.6-.8-1.8 0-2.7 2.2-3 3.4l-2 .6c-.6.2-.6.2-.7.8L4 19.6l11.2 2.1 5-1.1-2.4-14.2Z"
          fill="#95BF47"
        />
        <path
          d="M12.2 10.2c-.4-.2-.9-.3-1.4-.3-.9 0-1.6.5-1.6 1.3 0 1.4 2.1 1.6 2.1 2.9 0 .9-.7 1.5-1.8 1.5-.7 0-1.3-.2-1.8-.5l.3-1c.5.3 1 .5 1.4.5.4 0 .7-.2.7-.5 0-.8-2.1-1-2.1-2.8 0-1.3.9-2.3 2.5-2.3.6 0 1.1.1 1.5.3l.2.9Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Razorpay',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M14.8 3 9.2 13.7l3.5 1.2L17.6 3h-2.8Z" fill="#3395FF" />
        <path d="M9.7 9.6 5.4 21h4.1l3.6-8.7-3.4-2.7Z" fill="#072654" />
      </svg>
    ),
  },
  {
    name: 'Google Sheets',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" fill="#0F9D58" />
        <path d="M14 2v5h5" fill="#87CEAC" />
        <rect x="7" y="10" width="10" height="7" rx="0.8" stroke="#FFFFFF" strokeWidth="1.3" />
        <path d="M7 13.5h10M12 10v7" stroke="#FFFFFF" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    name: 'Calendar',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="17" rx="3" fill="#4285F4" />
        <rect x="6" y="8" width="12" height="10" rx="1.2" fill="#FFFFFF" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#4285F4"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          31
        </text>
      </svg>
    ),
  },
  {
    name: 'Webhooks',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
        <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
        <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
      </svg>
    ),
  },
  {
    name: 'Zapier',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#FF4F00" />
        <path d="M12 6.5v11M6.5 12h11M8.1 8.1l7.8 7.8M15.9 8.1l-7.8 7.8" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'HubSpot',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#FF7A59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="13" cy="12" r="3.5" />
        <circle cx="13" cy="4.5" r="1.5" fill="#FF7A59" />
        <circle cx="19" cy="16.5" r="1.5" fill="#FF7A59" />
        <circle cx="6.5" cy="15.5" r="2" />
        <path d="M13 8.5V6M15.9 14l2 1.5M10 13.5l-1.8 1" />
      </svg>
    ),
  },
  {
    name: 'REST API',
    logo: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#4F46E5" />
        <path d="M9.5 8.5 6.5 12l3 3.5M14.5 8.5l3 3.5-3 3.5M12.8 8l-1.6 8" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export function AutomationSection() {
  return (
    <section id="automation">
      <BlueprintFrame className="py-20 max-[720px]:py-12 px-8 max-[720px]:px-4">
        <FadeUp distance={10}>
          <div className="max-w-[680px]">
            <SectionEyebrow label="Inbox + AI + Workflows" />
            <h2
              className={`${SERIF_FONT} text-[clamp(34px,4vw,50px)] font-normal tracking-[-0.025em] leading-[1.06] text-[#0A0A0A] text-balance`}
            >
              Together, they convert every conversation
            </h2>
            <p className="mt-4 text-[16.5px] text-[#52525B] max-w-[540px] leading-[1.6]">
              Build plain-language automations that connect Instagram comments, WhatsApp templates,
              AI parsing, and teammate assignments — with every run logged.
            </p>
            <div className="flex items-center gap-2.5 flex-wrap mt-6">
              <a href="#waitlist" className={BTN_PRIMARY}>
                Join waitlist
              </a>
              <a href="#inbox-demo" className={BTN_SECONDARY}>
                View demo
              </a>
            </div>
          </div>
        </FadeUp>

        {/* 3-Card Showcase Row */}
        <div className="grid grid-cols-3 max-[980px]:grid-cols-1 gap-5 mt-12">
          {[
            {
              title: 'Work together, seamlessly',
              desc: 'AI handles routine questions and hands off complex leads to the right sales rep with full context.',
              image: '/images/landing/card1.webp',
            },
            {
              title: 'Self-improving workflows',
              desc: 'Inspect every run log, spot drop-offs, and refine prompts or conditions in seconds.',
              image: '/images/landing/card2.webp',
            },
            {
              title: 'Centralized Knowledge Hub',
              desc: 'Sync your product catalogue, pricing PDFs, and FAQs so AI answers stay accurate.',
              image: '/images/landing/card3.webp',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="border border-[#E5E5E5] rounded-[10px] overflow-hidden bg-[#FAFAFA] flex flex-col"
            >
              <div className="relative w-full aspect-[4/3] border-b border-[#E5E5E5] bg-white">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className={`${DISPLAY_FONT} text-[16px] font-semibold text-[#0A0A0A]`}>
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#52525B] mt-1.5 leading-[1.55]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </BlueprintFrame>

      {/* Integrations Band */}
      <BlueprintFrame className="py-20 max-[720px]:py-12 px-8 max-[720px]:px-4 bg-[#FAFAFA]">
        <div className="grid grid-cols-[1fr_1.1fr] max-[980px]:grid-cols-1 gap-12 items-center">
          <div>
            <SectionEyebrow label="Integrations" />
            <h2
              className={`${SERIF_FONT} text-[clamp(32px,3.8vw,46px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#0A0A0A]`}
            >
              Works with the tools you already use
            </h2>
            <p className="mt-4 text-[16px] text-[#52525B] leading-[1.6] max-w-[460px]">
              Connect Parsona to your store, payments, calendar, and spreadsheets so every customer
              update and order status lives right inside the conversation.
            </p>
            <div className="flex items-center gap-2.5 flex-wrap mt-6">
              <a href="#waitlist" className={BTN_PRIMARY}>
                Join waitlist
              </a>
              <a href="#inbox-demo" className={BTN_SECONDARY}>
                View demo
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 max-[520px]:grid-cols-2 border-t border-l border-[#E5E5E5] bg-white">
            {INTEGRATIONS.map((tool) => (
              <div
                key={tool.name}
                className="border-r border-b border-[#E5E5E5] py-5 px-4 flex items-center justify-center gap-2.5 text-center text-[13.5px] font-medium text-[#0A0A0A] hover:bg-[#FAFAFA] transition-colors"
              >
                {tool.logo}
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </BlueprintFrame>
    </section>
  )
}
