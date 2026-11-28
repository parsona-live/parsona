'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Image as ImageIcon, Play, ShieldCheck } from 'lucide-react'
import {
  BlueprintFrame,
  BTN_PRIMARY,
  BTN_SECONDARY,
  MediaPlaceholder,
  MONO_FONT,
  SERIF_FONT,
} from './shared'
import { FadeUp } from './motion'
import { InboxConsoleDemo } from './inbox-console-demo'

interface HeroLogoTile {
  label: string
  bg: string
  color: string
  border?: string
  icon: React.ReactNode
}

const SOCIAL_TILES: HeroLogoTile[] = [
  {
    label: 'WhatsApp',
    bg: '#25D366',
    color: '#FFFFFF',
    border: '#1EBE5D',
    icon: (
      <svg className="w-[0.56em] h-[0.56em]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.03 2a9.95 9.95 0 0 0-8.46 15.22L2 22l4.93-1.54A9.96 9.96 0 1 0 12.03 2Zm5.8 14.12c-.25.7-1.44 1.34-1.99 1.41-.51.07-1.15.1-1.86-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.22-1.62-1.22-3.09s.77-2.19 1.04-2.49c.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    bg: 'linear-gradient(135deg, #F58529 0%, #DD2A7B 52%, #8134AF 100%)',
    color: '#FFFFFF',
    border: 'rgba(221,42,123,0.4)',
    icon: (
      <svg
        className="w-[0.52em] h-[0.52em]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    bg: '#1877F2',
    color: '#FFFFFF',
    border: '#1565D8',
    icon: (
      <svg className="w-[0.54em] h-[0.54em]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.9 1.44 5.49 3.7 7.18V22l3.4-1.87c.91.25 1.88.39 2.9.39 5.52 0 10-4.14 10-9.27S17.52 2 12 2Zm1 12.46-2.55-2.72-4.98 2.72 5.48-5.82 2.61 2.72 4.92-2.72-5.48 5.82Z" />
      </svg>
    ),
  },
]

function AutoLogoTile({
  items,
  intervalMs,
  initialDelayMs = 0,
}: {
  items: HeroLogoTile[]
  intervalMs: number
  initialDelayMs?: number
}) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    let intervalId: number | undefined
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setIndex((prev) => (prev + 1) % items.length)
      }, intervalMs)
    }, initialDelayMs)

    return () => {
      window.clearTimeout(timeoutId)
      if (intervalId !== undefined) window.clearInterval(intervalId)
    }
  }, [items.length, intervalMs, initialDelayMs])

  const current = items[index] ?? items[0]

  return (
    <button
      type="button"
      onClick={() => setIndex((prev) => (prev + 1) % items.length)}
      aria-label={`${current.label} — click to switch`}
      className="group relative inline-flex items-center justify-center align-middle w-[0.92em] h-[0.92em] rounded-[0.24em] mx-[0.12em] -translate-y-[0.05em] cursor-pointer transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
      style={{
        background: current.bg,
        color: current.color,
        border: `1px solid ${current.border ?? 'rgba(10,10,10,0.12)'}`,
        boxShadow: '0 6px 18px -4px rgba(10,10,10,0.18), 0 1px 2px rgba(10,10,10,0.08)',
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={current.label}
          initial={{ opacity: 0, scale: 0.7, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: -6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center justify-center"
        >
          {current.icon}
        </motion.span>
      </AnimatePresence>

      <span
        aria-hidden="true"
        className={`pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-[5px] bg-[#0A0A0A] text-white ${MONO_FONT} text-[10px] font-medium z-30`}
      >
        {current.label}
      </span>
    </button>
  )
}

const INDUSTRY_BADGES = [
  { label: 'D2C & Retail', dot: '#10B981' },
  { label: 'Healthcare & Clinics', dot: '#2563EB' },
  { label: 'Real Estate', dot: '#7C3AED' },
  { label: 'Marketing Agencies', dot: '#F59E0B' },
  { label: 'Coaching & EdTech', dot: '#EC4899' },
  { label: 'Automotive', dot: '#0A0A0A' },
  { label: 'Travel & Hospitality', dot: '#06B6D4' },
  { label: 'Salons & Wellness', dot: '#8B5CF6' },
  { label: 'Home Services', dot: '#16A34A' },
  { label: 'B2B Sales Teams', dot: '#3B82F6' },
]

export function HeroSection() {
  const [showcaseMode, setShowcaseMode] = useState<'interactive' | 'video'>('interactive')

  return (
    <section className="bg-white">
      {/* Architectural Hero Band — no overflow-hidden so floating cards are never clipped */}
      <BlueprintFrame
        topBorder={false}
        corners={false}
        className="pt-20 pb-16 max-[720px]:pt-12 max-[720px]:pb-12 px-8 max-[720px]:px-5"
      >
        {/* Subtle Halftone Dot Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <Image
            src="/images/waitlist-dots.webp"
            alt=""
            fill
            unoptimized
            className="select-none object-cover object-center opacity-35"
          />
        </div>

        {/* Left Staggered Overlapping Floating Cards (no text) */}
        <div className="hidden min-[1140px]:block pointer-events-none" aria-hidden="true">
          <div className="absolute left-10 top-10 w-[155px] h-[200px] rounded-[8px] border border-[#E5E5E5] bg-[#F7F7F7] shadow-[var(--shadow-dropdown)] overflow-hidden flex items-center justify-center z-10">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(10,10,10,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.04) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <span className="relative z-10 w-9 h-9 rounded-full border border-[#E5E5E5] bg-white grid place-items-center text-[#71717A]">
              <ImageIcon className="w-4 h-4" />
            </span>
          </div>
          <div className="absolute left-2 top-[150px] w-[140px] h-[180px] rounded-[8px] border border-[#E5E5E5] bg-[#F0F0F2] shadow-[var(--shadow-dropdown)] overflow-hidden flex items-center justify-center z-20">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(10,10,10,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.04) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <span className="relative z-10 w-9 h-9 rounded-full border border-[#E5E5E5] bg-white grid place-items-center text-[#71717A]">
              <ImageIcon className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Right Staggered Overlapping Floating Cards (no text) */}
        <div className="hidden min-[1140px]:block pointer-events-none" aria-hidden="true">
          <div className="absolute right-10 top-12 w-[155px] h-[200px] rounded-[8px] border border-[#E5E5E5] bg-[#F7F7F7] shadow-[var(--shadow-dropdown)] overflow-hidden flex items-center justify-center z-10">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(10,10,10,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.04) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <span className="relative z-10 w-9 h-9 rounded-full border border-[#E5E5E5] bg-white grid place-items-center text-[#71717A]">
              <ImageIcon className="w-4 h-4" />
            </span>
          </div>
          <div className="absolute right-2 top-[160px] w-[140px] h-[180px] rounded-[8px] border border-[#E5E5E5] bg-[#F0F0F2] shadow-[var(--shadow-dropdown)] overflow-hidden flex items-center justify-center z-20">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(10,10,10,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.04) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <span className="relative z-10 w-9 h-9 rounded-full border border-[#E5E5E5] bg-white grid place-items-center text-[#71717A]">
              <ImageIcon className="w-4 h-4" />
            </span>
          </div>
        </div>

        <div className="max-w-[660px] mx-auto text-center relative z-20">
          <FadeUp trigger="mount" delay={0.02} distance={8}>
            <div
              className={`inline-flex items-center gap-2 ${MONO_FONT} text-[11.5px] font-medium text-[#52525B] bg-[#FAFAFA] border border-[#E5E5E5] rounded-full px-3.5 py-1 mb-6`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <span>WhatsApp · Instagram · Facebook · Voice AI</span>
            </div>
          </FadeUp>

          <FadeUp trigger="mount" delay={0.06} distance={10}>
            <h1
              className={`${SERIF_FONT} text-[clamp(42px,5.3vw,70px)] font-normal tracking-[-0.025em] leading-[1.06] text-[#0A0A0A]`}
            >
              The               <AutoLogoTile items={SOCIAL_TILES} intervalMs={2600} initialDelayMs={300} />{' '}
 AI {" "} Infra...
              <br />
              for{' '}
              every customer lead
            </h1>
          </FadeUp>

          <FadeUp trigger="mount" delay={0.12} distance={10}>
            <p className="mt-6 text-[17.5px] max-[720px]:text-[16px] text-[#52525B] max-w-[580px] mx-auto leading-[1.6] text-pretty">
              Parsona brings WhatsApp, Instagram, Facebook, and phone calls into one shared team
              inbox — with AI agents that qualify leads and a built-in CRM that closes them.
            </p>
          </FadeUp>

          <FadeUp trigger="mount" delay={0.16} distance={10}>
            <div className="flex items-center justify-center gap-3 flex-wrap mt-8">
              <a href="#waitlist" className={`${BTN_PRIMARY} h-11 px-5`}>
                <span>Join waitlist</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#inbox-demo" className={`${BTN_SECONDARY} h-11 px-5`}>
                <Play className="w-3.5 h-3.5 fill-current text-[#2563EB]" />
                <span>View live demo</span>
              </a>
            </div>
            <p
              className={`mt-4 inline-flex items-center justify-center gap-1.5 ${MONO_FONT} text-[11.5px] text-[#71717A]`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Official Meta Business API · No credit card required</span>
            </p>
          </FadeUp>
        </div>
      </BlueprintFrame>

      {/* Two Engines, One Seamless Workspace */}
      <BlueprintFrame className="px-8 max-[720px]:px-4 py-14 max-[720px]:py-10 bg-[#FAFAFA]">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-6">
          <div>
            <p
              className={`${SERIF_FONT} text-[28px] max-[720px]:text-[24px] tracking-[-0.02em] text-[#0A0A0A]`}
            >
              Two engines, <span className="text-[#71717A]">one seamless workspace</span>
            </p>
          </div>

          <div
            className="inline-flex border border-[#E5E5E5] rounded-[8px] p-0.5 bg-white"
            role="group"
            aria-label="Demo view mode"
          >
            <button
              type="button"
              onClick={() => setShowcaseMode('interactive')}
              className={`px-3 py-1.5 rounded-[6px] text-[12.5px] font-medium transition-colors cursor-pointer ${
                showcaseMode === 'interactive'
                  ? 'bg-[#0A0A0A] text-white'
                  : 'text-[#52525B] hover:text-[#0A0A0A]'
              }`}
            >
              Interactive Console
            </button>
            <button
              type="button"
              onClick={() => setShowcaseMode('video')}
              className={`px-3 py-1.5 rounded-[6px] text-[12.5px] font-medium transition-colors cursor-pointer ${
                showcaseMode === 'video'
                  ? 'bg-[#0A0A0A] text-white'
                  : 'text-[#52525B] hover:text-[#0A0A0A]'
              }`}
            >
              Product Video Slot
            </button>
          </div>
        </div>

        <div
          id="inbox-demo"
          className="scroll-mt-[84px] rounded-[12px] border border-[#E5E5E5] bg-white p-2 max-[720px]:p-1.5 shadow-[0_24px_60px_-20px_rgba(10,10,10,0.1)]"
        >
          {showcaseMode === 'interactive' ? (
            <InboxConsoleDemo embedded />
          ) : (
            <MediaPlaceholder
              type="video"
              label="Product Walkthrough Video Placeholder"
              hint="16:9 MP4 / Loom / Screen Recording showing Parsona Inbox + AI Agent + CRM (recommended 1920×1080)"
              aspectClass="aspect-[16/9]"
            />
          )}
        </div>
      </BlueprintFrame>

      {/* Trusted By / Verticals Strip */}
      <BlueprintFrame className="py-10 px-8 max-[720px]:px-4">
        <p
          className={`text-center ${MONO_FONT} text-[11px] font-medium tracking-[0.12em] uppercase text-[#71717A] mb-6`}
        >
          Built for 100+ early-access teams across
        </p>
        <div className="grid grid-cols-5 max-[980px]:grid-cols-2 border-t border-l border-[#E5E5E5]">
          {INDUSTRY_BADGES.map((item) => (
            <div
              key={item.label}
              className="border-r border-b border-[#E5E5E5] py-4 px-3 flex items-center justify-center gap-2 text-center text-[13px] font-medium text-[#3F3F46] bg-white hover:bg-[#FAFAFA] transition-colors"
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: item.dot }}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </BlueprintFrame>
    </section>
  )
}
