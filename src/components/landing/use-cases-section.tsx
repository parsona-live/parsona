'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import {
  BlueprintFrame,
  BTN_PRIMARY,
  DISPLAY_FONT,
  MediaPlaceholder,
  MONO_FONT,
  SectionEyebrow,
  SERIF_FONT,
} from './shared'
import { FadeUp } from './motion'

interface UseCaseCard {
  badge: string
  badgeBg: string
  badgeText: string
  title: string
  description: string
  image?: string
  slot: string
  chips: string[]
}

const USE_CASE_CARDS: UseCaseCard[] = [
  {
    badge: 'Commerce',
    badgeBg: '#ECFDF5',
    badgeText: '#166534',
    title: 'D2C & retail',
    description: 'WhatsApp catalogues, cart recovery, COD verification and live shipping updates.',
    image: '/images/use-cases/d2c-retail.jpg',
    slot: 'Image · D2C Store',
    chips: ['Cart recovery', 'COD verify'],
  },
  {
    badge: 'Property',
    badgeBg: '#F5F3FF',
    badgeText: '#5B21B6',
    title: 'Real estate',
    description: 'Qualify Meta ad leads by budget & BHK, drop brochures and book site visits.',
    image: '/images/use-cases/real-estate.jpg',
    slot: 'Image · Real Estate',
    chips: ['Site visits', 'Lead scoring'],
  },
  {
    badge: 'Healthcare',
    badgeBg: '#EFF6FF',
    badgeText: '#1E40AF',
    title: 'Clinics & services',
    description: 'Bookings, reschedules and appointment reminders on autopilot with 1-tap handoff.',
    image: '/images/use-cases/clinics-services.jpg',
    slot: 'Image · Clinic Desk',
    chips: ['Appointments', 'Reminders'],
  },
  {
    badge: 'Partners',
    badgeBg: '#FFFBEB',
    badgeText: '#92400E',
    title: 'Agencies',
    description: 'Manage multiple client brands from one login with separate numbers and roles.',
    image: '/images/use-cases/agencies.jpg',
    slot: 'Image · Agency Team',
    chips: ['Multi-brand', 'Roles'],
  },
  {
    badge: 'EdTech',
    badgeBg: '#FFF1F2',
    badgeText: '#9F1239',
    title: 'Coaching & courses',
    description: 'Answer course FAQs instantly, book counselling calls and send batch reminders.',
    image: '/images/use-cases/coaching-education.jpg',
    slot: 'Image · Coaching',
    chips: ['Admissions', 'Fee alerts'],
  },
]

const QUOTES = [
  {
    tab: 'Clinic Operations',
    quote:
      '“We consolidated WhatsApp, Instagram DMs, and appointment reminders into one timeline — cutting our manual follow-up time by 75%.”',
    author: 'Dr. Arjun Mehta',
    role: 'Founder, Krishna Skin & Hair Clinic',
    slot: 'Portrait · Dr. Arjun Mehta',
  },
  {
    tab: 'D2C Support',
    quote:
      '“Abandoned cart recovery and COD confirmations on WhatsApp boosted our prepaid conversions within the first two weeks.”',
    author: 'Rhea Kapoor',
    role: 'Head of Growth, Loom & Thread D2C',
    slot: 'Portrait · Rhea Kapoor',
  },
  {
    tab: 'Real Estate',
    quote:
      '“Every Meta lead gets an instant brochure and budget qualification on WhatsApp before our sales advisors even pick up the phone.”',
    author: 'Vikram Deshmukh',
    role: 'VP Sales, Horizon Realty Group',
    slot: 'Portrait · Vikram Deshmukh',
  },
]

function CompactUseCaseCard({ card }: { card: UseCaseCard }) {
  return (
    <article className="group w-[280px] sm:w-[300px] shrink-0 bg-white border border-[#E5E5E5] rounded-[10px] p-3.5 shadow-[var(--shadow-card)] hover:border-[#0A0A0A] transition-colors flex flex-col">
      {card.image ? (
        <div className="relative aspect-[16/10] w-full rounded-[7px] overflow-hidden border border-[#E5E5E5] bg-[#FAFAFA] mb-3">
          <Image
            src={card.image}
            alt={card.title}
            fill
            unoptimized
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <MediaPlaceholder
          type="image"
          label={card.slot}
          aspectClass="aspect-[16/10]"
          className="mb-3"
        />
      )}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span
          className={`${MONO_FONT} font-medium text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 rounded-[4px]`}
          style={{ backgroundColor: card.badgeBg, color: card.badgeText }}
        >
          {card.badge}
        </span>
      </div>
      <h3 className={`${DISPLAY_FONT} text-[16.5px] font-semibold text-[#0A0A0A] leading-[1.25]`}>
        {card.title}
      </h3>
      <p className="text-[13px] text-[#52525B] mt-1 leading-[1.5] line-clamp-2 flex-1">
        {card.description}
      </p>
      <div className="flex gap-1.5 flex-wrap mt-3 pt-2.5 border-t border-[#F4F4F5]">
        {card.chips.map((chip) => (
          <span
            key={chip}
            className={`${MONO_FONT} font-medium text-[10.5px] px-2 py-0.5 rounded-[4px] bg-[#FAFAFA] border border-[#E5E5E5] text-[#3F3F46]`}
          >
            {chip}
          </span>
        ))}
      </div>
    </article>
  )
}

export function UseCasesSection() {
  const [activeQuote, setActiveQuote] = useState(0)
  const currentQuote = QUOTES[activeQuote]

  return (
    <section id="use-cases">
      <BlueprintFrame className="py-20 max-[720px]:py-12 overflow-hidden">
        <div className="px-8 max-[720px]:px-4">
          <FadeUp distance={10}>
            <div className="flex items-end justify-between gap-6 flex-wrap">
              <div className="max-w-[620px]">
                <SectionEyebrow label="Use cases" />
                <h2
                  className={`${SERIF_FONT} text-[clamp(34px,4vw,50px)] font-normal tracking-[-0.025em] leading-[1.06] text-[#0A0A0A] text-balance`}
                >
                  Whatever you sell, chat is the shop
                </h2>
                <p className="mt-3.5 text-[16px] text-[#52525B] leading-[1.6]">
                  Built for teams that close deals and book appointments directly over chat.
                </p>
              </div>
              <span className={`${MONO_FONT} text-[11px] text-[#71717A]`}>
                Hover any card to pause scroll
              </span>
            </div>
          </FadeUp>
        </div>

        {/* Horizontal Automatic Scroll Marquee of Compact Cards */}
        <div className="relative mt-10">
          {/* Subtle edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent z-10"
          />

          <div className="group flex overflow-hidden">
            <div className="flex gap-4 w-max animate-[landing-marquee_34s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none px-2">
              {[...USE_CASE_CARDS, ...USE_CASE_CARDS].map((card, idx) => (
                <CompactUseCaseCard key={`${card.title}-${idx}`} card={card} />
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Light Iridescent Anchor Strip + Interactive Customer Quote */}
        <div className="px-8 max-[720px]:px-4 mt-12 space-y-8">
          <article className="relative overflow-hidden w-full bg-[#D5DCE4] text-[#0A0A0A] border border-[#E5E5E5] rounded-[10px] p-7 max-[720px]:p-5 flex items-center justify-between gap-8 max-[980px]:flex-col max-[980px]:items-start">
            <Image
              src="/images/iridescent-orb.webp"
              alt=""
              width={2544}
              height={1904}
              unoptimized
              aria-hidden="true"
              className="pointer-events-none select-none absolute left-[24%] top-[45%] w-[210%] max-w-none -translate-y-1/2 -rotate-[18deg] md:left-[34%] md:w-[135%] lg:left-[32%] lg:w-[125%] lg:-translate-y-[44%]"
            />

            <div className="relative z-10 max-w-[600px]">
              <span
                className={`inline-block ${MONO_FONT} font-medium text-[10.5px] uppercase tracking-[0.08em] text-[#3F3F46] mb-2`}
              >
                Salons · Travel · Automotive · Local teams
              </span>
              <h3
                className={`${SERIF_FONT} text-[clamp(24px,2.8vw,30px)] font-normal tracking-[-0.02em] leading-[1.15] text-[#0A0A0A]`}
              >
                Built for every service business that closes on chat
              </h3>
              <p className="text-[#3F3F46] text-[14.5px] mt-2 leading-[1.6]">
                Confirm salon slots, share travel itineraries, book test drives, or collect Google
                reviews — Parsona keeps every follow-up moving automatically.
              </p>
            </div>

            <a href="#waitlist" className={`${BTN_PRIMARY} relative z-10 shrink-0 max-[720px]:w-full`}>
              <span>Join waitlist</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </article>

          {/* Interactive 3-Tab Customer Quote Block */}
          <div className="border border-[#E5E5E5] rounded-[10px] overflow-hidden bg-[#FAFAFA]">
            <div className="grid grid-cols-3 max-[600px]:grid-cols-1 border-b border-[#E5E5E5] bg-white" role="tablist">
              {QUOTES.map((q, idx) => {
                const active = activeQuote === idx
                return (
                  <button
                    key={q.tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveQuote(idx)}
                    className={`px-4 py-3 text-left ${MONO_FONT} text-[11px] uppercase transition-colors cursor-pointer ${
                      idx < QUOTES.length - 1 ? 'border-r max-[600px]:border-r-0 max-[600px]:border-b border-[#E5E5E5]' : ''
                    } ${
                      active
                        ? 'font-semibold text-[#0A0A0A] bg-[#FAFAFA] border-b-2 border-b-[#2563EB]'
                        : 'text-[#71717A] hover:text-[#0A0A0A]'
                    }`}
                  >
                    {q.tab}
                  </button>
                )
              })}
            </div>
            <div className="p-8 max-[720px]:p-5 grid grid-cols-[1.4fr_0.6fr] max-[860px]:grid-cols-1 gap-8 items-center">
              <div>
                <blockquote
                  className={`${SERIF_FONT} text-[clamp(22px,2.5vw,29px)] leading-[1.25] tracking-[-0.015em] text-[#0A0A0A]`}
                >
                  {currentQuote.quote}
                </blockquote>
                <div className="mt-5">
                  <div className="text-[14px] font-semibold text-[#0A0A0A]">
                    {currentQuote.author}
                  </div>
                  <div className="text-[13px] text-[#71717A]">{currentQuote.role}</div>
                </div>
              </div>
              <MediaPlaceholder
                type="image"
                label={currentQuote.slot}
                hint="1:1 customer headshot"
                aspectClass="aspect-square max-w-[200px] w-full mx-auto"
              />
            </div>
          </div>
        </div>
      </BlueprintFrame>
    </section>
  )
}
