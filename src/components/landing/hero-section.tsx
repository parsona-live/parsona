'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  Building2,
  Car,
  GraduationCap,
  Megaphone,
  Pause,
  Plane,
  Play,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react'
import {
  BlueprintFrame,
  BTN_PRIMARY,
  BTN_SECONDARY,
  MONO_FONT,
  SERIF_FONT,
} from './shared'
import { FadeUp } from './motion'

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
      <svg className="w-[0.55em] h-[0.55em]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
    label: 'Messenger',
    bg: '#1877F2',
    color: '#FFFFFF',
    border: '#1565D8',
    icon: (
      <svg className="w-[0.54em] h-[0.54em]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.9 1.44 5.49 3.7 7.18V22l3.4-1.87c.91.25 1.88.39 2.9.39 5.52 0 10-4.14 10-9.27S17.52 2 12 2Zm1 12.46-2.55-2.72-4.98 2.72 5.48-5.82 2.61 2.72 4.92-2.72-5.48 5.82Z" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    bg: '#7C3AED',
    color: '#FFFFFF',
    border: '#6D28D9',
    icon: (
      <svg
        className="w-[0.5em] h-[0.5em]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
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
      aria-label={`${current.label} — click to switch channel`}
      className="group relative inline-block shrink-0 align-middle w-[0.76em] h-[0.76em] rounded-[0.2em] -translate-y-[0.06em] cursor-pointer transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
      style={{
        background: current.bg,
        color: current.color,
        border: `1px solid ${current.border ?? 'rgba(10,10,10,0.12)'}`,
        boxShadow: '0 6px 18px -4px rgba(10,10,10,0.18), 0 1px 2px rgba(10,10,10,0.08)',
      }}
    >
      <span className="relative block w-full h-full overflow-hidden rounded-[inherit]">
        <AnimatePresence initial={false}>
          <motion.span
            key={current.label}
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.78 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {current.icon}
          </motion.span>
        </AnimatePresence>
      </span>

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
  { label: 'D2C & Retail', color: '#10B981', icon: ShoppingBag },
  { label: 'Healthcare & Clinics', color: '#2563EB', icon: Stethoscope },
  { label: 'Real Estate', color: '#7C3AED', icon: Building2 },
  { label: 'Marketing Agencies', color: '#F59E0B', icon: Megaphone },
  { label: 'Coaching & EdTech', color: '#EC4899', icon: GraduationCap },
  { label: 'Automotive', color: '#0A0A0A', icon: Car },
  { label: 'Travel & Hospitality', color: '#06B6D4', icon: Plane },
  { label: 'Salons & Wellness', color: '#8B5CF6', icon: Sparkles },
  { label: 'Home Services', color: '#16A34A', icon: Wrench },
  { label: 'B2B Sales Teams', color: '#3B82F6', icon: Briefcase },
]

function IntroVideoPlayer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const manuallyPausedRef = useRef(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    const video = videoRef.current
    if (!container || !video) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        if (entry.isIntersecting) {
          if (!manuallyPausedRef.current) {
            video.play().catch(() => {
              video.muted = true
              setIsMuted(true)
              video.play().catch(() => {})
            })
          }
        } else {
          video.pause()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      manuallyPausedRef.current = false
      video.play().catch(() => {
        video.muted = true
        setIsMuted(true)
        video.play().catch(() => {})
      })
    } else {
      manuallyPausedRef.current = true
      video.pause()
    }
  }

  const toggleMute = () => {
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    if (videoRef.current) {
      videoRef.current.muted = nextMuted
      if (videoRef.current.paused && !manuallyPausedRef.current) {
        videoRef.current.play().catch(() => {})
      }
    }
  }

  return (
    <div
      ref={containerRef}
      className="group relative aspect-[16/9] w-full overflow-hidden rounded-[8px] bg-[#0A0A0A]"
    >
      <video
        ref={videoRef}
        src="/videos/intro.mp4"
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="w-full h-full object-cover cursor-pointer"
        aria-label="Parsona product walkthrough video"
      />

      {/* Centered Play / Pause Button */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause video' : 'Play video'}
        aria-pressed={isPlaying}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-14 h-14 rounded-full bg-[#0A0A0A]/80 hover:bg-[#0A0A0A] text-white border border-white/20 backdrop-blur-sm grid place-items-center shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition-opacity duration-200 cursor-pointer ${
          isPlaying
            ? 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
            : 'opacity-100'
        }`}
      >
        {isPlaying ? (
          <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
        ) : (
          <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        aria-pressed={!isMuted}
        className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A]/80 hover:bg-[#0A0A0A] text-white border border-white/15 backdrop-blur-sm px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer"
      >
        {isMuted ? (
          <>
            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Unmute</span>
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mute</span>
          </>
        )}
      </button>
    </div>
  )
}

export function HeroSection() {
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
            loading="eager"
            unoptimized
            className="select-none object-cover object-center opacity-35"
          />
        </div>

        <div className="max-w-[920px] mx-auto text-center relative z-20">
          <FadeUp trigger="mount" delay={0.02} distance={8}>
            <a
              href="#waitlist"
              className="group inline-flex items-center gap-2.5 max-w-full bg-white hover:bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#D4D4D4] rounded-full pl-2 pr-3.5 py-1 mb-6 shadow-[0_1px_2px_rgba(10,10,10,0.04)] transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] text-white px-2.5 py-0.5 text-[11px] font-medium tracking-[-0.01em] shrink-0">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10B981]" />
                </span>
                <span>Early Access</span>
              </span>
              <span className="text-[12.5px] font-medium text-[#3F3F46] truncate">
                WhatsApp, Instagram, Messenger &amp; Voice AI
              </span>
              <ArrowRight
                className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#0A0A0A] group-hover:translate-x-0.5 transition-all shrink-0"
                aria-hidden="true"
              />
            </a>
          </FadeUp>

          <FadeUp trigger="mount" delay={0.06} distance={10}>
            <h1
              className={`${SERIF_FONT} text-[clamp(34px,4.5vw,62px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#0A0A0A]`}
            >
              <span className="block sm:whitespace-nowrap">The AI communication layer</span>
              <span className="mt-1.5 inline-flex flex-wrap items-center justify-center gap-x-[0.2em]">
                <AutoLogoTile items={SOCIAL_TILES} intervalMs={2500} initialDelayMs={300} />
                <span>for your business.</span>
              </span>
            </h1>
          </FadeUp>

          <FadeUp trigger="mount" delay={0.12} distance={10}>
            <p className="mt-5 text-[16.5px] max-[720px]:text-[15.5px] text-[#52525B] max-w-[630px] mx-auto leading-[1.65] text-pretty">
              Parsona brings WhatsApp, Instagram and Facebook Messenger conversations into one
              shared workspace. AI agents help your team respond to customers, capture leads and
              automate follow-ups — all from one place.
            </p>
          </FadeUp>

          <FadeUp trigger="mount" delay={0.16} distance={10}>
            <div className="flex items-center justify-center gap-3 flex-wrap max-[480px]:flex-col max-[480px]:items-stretch mt-8">
              <a
                href="#waitlist"
                className={`${BTN_PRIMARY} h-11 px-6 shadow-[0_8px_20px_-6px_rgba(10,10,10,0.28)]`}
              >
                <span>Join the waitlist</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#inbox-demo" className={`${BTN_SECONDARY} h-11 px-5`}>
                <Play className="w-3 h-3 fill-current text-[#10B981]" />
                <span>View live demo</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#71717A]" />
              </a>
            </div>
            <p className="mt-6 text-[13px] font-medium tracking-[-0.01em] text-[#52525B]">
              One workspace. Connected conversations. Smarter customer engagement.
            </p>
          </FadeUp>
        </div>
      </BlueprintFrame>

      {/* See Parsona in action */}
      <BlueprintFrame className="px-8 max-[720px]:px-4 py-14 max-[720px]:py-10 bg-[#FAFAFA]">
        <div className="mb-6 max-w-[600px]">
          <h2
            className={`${SERIF_FONT} text-[32px] max-[720px]:text-[26px] tracking-[-0.02em] leading-[1.1] text-[#0A0A0A]`}
          >
            See Parsona in action.
          </h2>
          <p className="mt-2 text-[15px] leading-[1.55] text-[#52525B]">
            Discover how Parsona brings customer conversations, AI agents and workflows together
            in one workspace.
          </p>
        </div>

        <div
          id="inbox-demo"
          className="scroll-mt-[84px] rounded-[12px] border border-[#E5E5E5] bg-white p-2 max-[720px]:p-1.5 shadow-[0_24px_60px_-20px_rgba(10,10,10,0.1)]"
        >
          <IntroVideoPlayer />
        </div>
      </BlueprintFrame>

      {/* Trusted By / Verticals Strip */}
      <BlueprintFrame className="py-10 px-8 max-[720px]:px-4">
        <p
          className={`text-center ${MONO_FONT} text-[11px] font-medium tracking-[0.12em] uppercase text-[#71717A] mb-6`}
        >
          Built for 100+ early-access teams across
        </p>
        <div className="grid grid-cols-5 max-[980px]:grid-cols-2 max-[480px]:grid-cols-1 border-t border-l border-[#E5E5E5]">
          {INDUSTRY_BADGES.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="border-r border-b border-[#E5E5E5] py-4 px-3 flex items-center justify-center gap-2 text-center text-[13px] font-medium text-[#3F3F46] bg-white hover:bg-[#FAFAFA] transition-colors"
              >
                <Icon
                  className="w-3.5 h-3.5 shrink-0"
                  style={{ color: item.color }}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </div>
            )
          })}
        </div>
      </BlueprintFrame>
    </section>
  )
}
