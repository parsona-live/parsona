'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BlueprintFrame,
  BTN_PRIMARY,
  BTN_SECONDARY,
  DISPLAY_FONT,
  MediaPlaceholder,
  SectionEyebrow,
  SERIF_FONT,
} from './shared'
import { EASE, FadeUp } from './motion'

interface CarouselSlide {
  id: string
  kicker: string
  image: string
  alt: string
  accent: string
  bgTint: string
}

const SLIDE_DURATION_MS = 5000

const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'inbox',
    kicker: 'Team Inbox',
    image: '/images/landing/corosol1.webp',
    alt: 'Parsona shared team inbox preview',
    accent: '#10B981',
    bgTint: '#ECFDF5',
  },
  {
    id: 'broadcasts',
    kicker: 'Broadcasts',
    image: '/images/landing/corosol2.webp',
    alt: 'Parsona broadcast campaigns preview',
    accent: '#2563EB',
    bgTint: '#EFF6FF',
  },
  {
    id: 'crm',
    kicker: 'Built-in CRM',
    image: '/images/landing/corosol3.webp',
    alt: 'Parsona built-in CRM preview',
    accent: '#0A0A0A',
    bgTint: '#F4F4F5',
  },
  {
    id: 'flows',
    kicker: 'Flow Builder',
    image: '/images/landing/corosol4.webp',
    alt: 'Parsona visual flow builder preview',
    accent: '#F59E0B',
    bgTint: '#FFFBEB',
  },
  {
    id: 'ai',
    kicker: 'AI Agents',
    image: '/images/landing/corosol5.webp',
    alt: 'Parsona AI agents preview',
    accent: '#7C3AED',
    bgTint: '#F5F3FF',
  },
]

export function PlatformSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const startRef = useRef<number>(0)

  useEffect(() => {
    startRef.current = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const pct = Math.min(100, ((now - startRef.current) / SLIDE_DURATION_MS) * 100)
      if (pct >= 100) {
        setProgress(0)
        setActiveIndex((idx) => (idx + 1) % CAROUSEL_SLIDES.length)
        return
      }
      setProgress(pct)
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [activeIndex])

  const goToSlide = (idx: number) => {
    setProgress(0)
    setActiveIndex(idx)
  }

  const current = CAROUSEL_SLIDES[activeIndex]

  return (
    <section id="platform">
      <BlueprintFrame className="py-20 max-[720px]:py-12 px-8 max-[720px]:px-4">
        <FadeUp distance={10}>
          <div className="grid grid-cols-[1.15fr_0.85fr] max-[980px]:grid-cols-1 gap-10 items-center mb-12">
            <div>
              <SectionEyebrow label="Parsona Inbox" />
              <h2
                className={`${SERIF_FONT} text-[clamp(34px,4vw,50px)] font-normal tracking-[-0.025em] leading-[1.06] text-balance text-[#0A0A0A]`}
              >
                Parsona is a full-featured AI-powered team inbox
              </h2>
              <p className="mt-4 text-[16.5px] text-[#52525B] max-w-[520px] leading-[1.6]">
                With an omnichannel inbox, built-in CRM, and broadcast engine working alongside
                your team, every lead is qualified, assigned, and followed up without switching
                tools.
              </p>
              <div className="flex items-center gap-2.5 flex-wrap mt-6">
                <a href="#waitlist" className={BTN_PRIMARY}>
                  <span>Join waitlist</span>
                </a>
                <a href="#inbox-demo" className={BTN_SECONDARY}>
                  <span>View demo</span>
                </a>
              </div>
            </div>

            <MediaPlaceholder
              type="image"
              label="Editorial Illustration / Product Graphic"
              hint="4:3 monochrome line art or inbox preview graphic"
              aspectClass="aspect-[4/3]"
            />
          </div>
        </FadeUp>

        {/* Flush Auto-Advancing Image Carousel with Top-Border Progress Bar on Attached Bottom Tabs */}
        <div className="border border-[#E5E5E5] rounded-[10px] overflow-hidden bg-white shadow-[var(--shadow-card)]">
          {/* Subtle Tinted Image Viewport with Margin */}
          <div
            className="p-6 max-[720px]:p-3 transition-colors duration-300"
            style={{ backgroundColor: current.bgTint }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="relative aspect-[16/9] w-full rounded-[8px] overflow-hidden bg-transparent"
              >
                <Image
                  src={current.image}
                  alt={current.alt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Attached Bottom Tabs with Progress Bar Connected to Top Border */}
          <div
            className="grid grid-cols-5 max-[980px]:grid-cols-3 max-[520px]:grid-cols-2 border-t border-[#E5E5E5] bg-white"
            role="tablist"
            aria-label="Product showcase slides"
          >
            {CAROUSEL_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goToSlide(idx)}
                  className={`relative text-left px-4 py-3.5 border-r border-b min-[981px]:border-b-0 border-[#E5E5E5] last:border-r-0 cursor-pointer transition-colors ${
                    isActive ? 'bg-white' : 'bg-[#FAFAFA] hover:bg-white'
                  }`}
                >
                  {/* Top-border connected progress bar */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-[2.5px]"
                    style={{
                      width: isActive ? `${progress}%` : '0%',
                      backgroundColor: slide.accent,
                    }}
                  />

                  <span
                    className={`block text-[13px] truncate ${
                      isActive ? 'font-semibold text-[#0A0A0A]' : 'font-medium text-[#71717A]'
                    }`}
                  >
                    {slide.kicker}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 3-Column Feature Strip */}
        <div className="mt-10 grid grid-cols-3 max-[980px]:grid-cols-1 border-t border-l border-[#E5E5E5]">
          {[
            {
              title: 'Maximize efficiency with AI copilot',
              desc: 'AI drafts replies in seconds, summarizes long threads, and hands off to teammates with full context.',
            },
            {
              title: 'Built-in CRM for every contact',
              desc: 'Track lead stages, custom tags, orders, and notes right inside the conversation without external spreadsheets.',
            },
            {
              title: 'Approved WhatsApp broadcasts',
              desc: 'Send segmented campaigns on official Meta templates with real-time delivery and reply analytics.',
            },
          ].map((col) => (
            <div key={col.title} className="border-r border-b border-[#E5E5E5] p-6 bg-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 bg-[#0A0A0A]" aria-hidden="true" />
                <h3 className={`${DISPLAY_FONT} text-[15px] font-semibold text-[#0A0A0A]`}>
                  {col.title}
                </h3>
              </div>
              <p className="text-[14px] text-[#52525B] leading-[1.55]">{col.desc}</p>
            </div>
          ))}
        </div>
      </BlueprintFrame>
    </section>
  )
}
