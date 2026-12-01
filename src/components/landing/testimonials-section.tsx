'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { BlueprintFrame, MONO_FONT, SectionEyebrow, SERIF_FONT } from './shared'
import { FadeUp } from './motion'

interface TestimonialItem {
  tab: string
  quote: string
  author: string
  role: string
  image: string
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    tab: 'Clinic Operations',
    quote:
      '“We consolidated WhatsApp, Instagram DMs, and appointment reminders into one timeline — cutting our manual follow-up time by 75%.”',
    author: 'Dr. Arjun Mehta',
    role: 'Founder, Krishna Skin & Hair Clinic',
    image: '/images/use-cases/clinics-services.jpg',
  },
  {
    tab: 'D2C Support',
    quote:
      '“Abandoned cart recovery and COD confirmations on WhatsApp boosted our prepaid conversions within the first two weeks.”',
    author: 'Rhea Kapoor',
    role: 'Head of Growth, Loom & Thread D2C',
    image: '/images/use-cases/d2c-retail.jpg',
  },
  {
    tab: 'Real Estate',
    quote:
      '“Every Meta lead gets an instant brochure and budget qualification on WhatsApp before our sales advisors even pick up the phone.”',
    author: 'Vikram Deshmukh',
    role: 'VP Sales, Horizon Realty Group',
    image: '/images/use-cases/real-estate.jpg',
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const current = TESTIMONIALS[activeIndex]

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isPaused, activeIndex])

  return (
    <section id="testimonials">
      <BlueprintFrame className="py-20 max-[720px]:py-12 px-8 max-[720px]:px-4">
        <FadeUp distance={10}>
          <div className="max-w-[620px]">
            <SectionEyebrow label="Testimonials" />
            <h2
              className={`${SERIF_FONT} text-[clamp(34px,4vw,50px)] font-normal tracking-[-0.025em] leading-[1.06] text-[#0A0A0A] text-balance`}
            >
              Trusted by teams <br/> that deliver
            </h2>
            <p className="mt-3.5 text-[16px] text-[#52525B] leading-[1.6]">
              See how clinics, D2C brands, and sales teams turn every message into booked revenue.
            </p>
          </div>
        </FadeUp>

        {/* Borderless Editorial Testimonial (Light Mode) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-12 grid grid-cols-[1fr_220px] max-[860px]:grid-cols-1 gap-8 lg:gap-12 items-center"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-7 h-px bg-[#D4D4D4] shrink-0" aria-hidden="true" />
              <span
                className={`${MONO_FONT} text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]`}
              >
                {current.tab}
              </span>
            </div>

            <blockquote
              className={`${SERIF_FONT} text-[clamp(24px,2.8vw,34px)] font-normal leading-[1.28] tracking-[-0.015em] text-[#0A0A0A] text-pretty`}
            >
              {current.quote}
            </blockquote>

            <div className="mt-8 flex items-center gap-3.5">
              <span className="w-7 h-px bg-[#D4D4D4] shrink-0" aria-hidden="true" />
              <div>
                <div className="text-[14px] font-semibold text-[#0A0A0A] leading-tight">
                  {current.author}
                </div>
                <div className="text-[12.5px] text-[#71717A] mt-0.5">{current.role}</div>
              </div>
            </div>

            <div
              className="mt-8 flex items-center gap-2.5"
              role="tablist"
              aria-label="Customer testimonials"
            >
              {TESTIMONIALS.map((item, idx) => {
                const active = activeIndex === idx
                return (
                  <button
                    key={item.tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View testimonial from ${item.author}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      active
                        ? 'border border-[#0A0A0A]'
                        : 'border border-transparent hover:border-[#D4D4D4]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        active ? 'bg-[#0A0A0A]' : 'bg-[#D4D4D4]'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="relative aspect-[4/5] w-full max-w-[220px] max-[860px]:max-w-[200px] mx-auto rounded-[12px] overflow-hidden border border-[#E5E5E5] bg-white shadow-[0_12px_32px_-12px_rgba(10,10,10,0.12)]">
            <Image
              src={current.image}
              alt={current.author}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </div>
      </BlueprintFrame>
    </section>
  )
}
