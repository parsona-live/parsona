'use client'

import React, { useState } from 'react'
import { ArrowRight, Play, ShieldCheck, Sparkles } from 'lucide-react'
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
        {/* Left Floating Media Card — cleanly inside the 1200px rails */}
        <div className="hidden min-[1140px]:block absolute left-6 top-12 w-[210px] z-10">
          <div className="rounded-[10px] border border-[#E5E5E5] bg-white p-1.5 shadow-[var(--shadow-dropdown)]">
            <MediaPlaceholder
              type="image"
              label="Hero Visual Left"
              hint="4:3 team / chat photo"
              aspectClass="aspect-[4/3]"
            />
            <div className="mt-1.5 px-1.5 py-1 flex items-center justify-between text-[11px] text-[#52525B]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                WhatsApp API
              </span>
              <span className={MONO_FONT}>Live</span>
            </div>
          </div>
        </div>

        {/* Right Floating Video Card — cleanly inside the 1200px rails */}
        <div className="hidden min-[1140px]:block absolute right-6 top-20 w-[210px] z-10">
          <div className="rounded-[10px] border border-[#E5E5E5] bg-white p-1.5 shadow-[var(--shadow-dropdown)]">
            <MediaPlaceholder
              type="video"
              label="Hero Clip Right"
              hint="4:3 AI voice / inbox reel"
              aspectClass="aspect-[4/3]"
            />
            <div className="mt-1.5 px-1.5 py-1 flex items-center justify-between text-[11px] text-[#52525B]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A]">
                <Sparkles className="w-3 h-3 text-[#7C3AED]" />
                AI Agent
              </span>
              <span className={MONO_FONT}>1.2s reply</span>
            </div>
          </div>
        </div>

        <div className="max-w-[640px] mx-auto text-center relative z-20">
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
              className={`${SERIF_FONT} text-[clamp(42px,5.2vw,68px)] font-normal tracking-[-0.025em] leading-[1.03] text-[#0A0A0A] text-balance`}
            >
              A complete system for AI and human customer conversations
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
