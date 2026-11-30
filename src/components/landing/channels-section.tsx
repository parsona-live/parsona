'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Phone } from 'lucide-react'
import {
  BlueprintFrame,
  BTN_PRIMARY,
  BTN_SECONDARY,
  DISPLAY_FONT,
  MediaPlaceholder,
  MONO_FONT,
  SectionEyebrow,
  SERIF_FONT,
} from './shared'
import { FadeUp, useDownScrollReveal } from './motion'

type ChannelName = 'WhatsApp' | 'Instagram' | 'Facebook' | 'Voice'

const CHANNELS: {
  name: ChannelName
  description: string
  color: string
  brandBg: string
  brandBorder: string
  soon?: boolean
  icon: React.ReactNode
}[] = [
  {
    name: 'WhatsApp',
    description:
      'Official Business API with approved templates, appointment reminders, service lists and click-to-chat links.',
    color: '#25D366',
    brandBg: '#25D366',
    brandBorder: '#1EBE5D',
    icon: (
      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.03 2a9.95 9.95 0 0 0-8.46 15.22L2 22l4.93-1.54A9.96 9.96 0 1 0 12.03 2Zm5.8 14.12c-.25.7-1.44 1.34-1.99 1.41-.51.07-1.15.1-1.86-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.22-1.62-1.22-3.09s.77-2.19 1.04-2.49c.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    description:
      'DMs, story replies and comment-to-DM flows that start the moment someone types a keyword.',
    color: '#E11D48',
    brandBg: 'linear-gradient(135deg, #F58529 0%, #DD2A7B 52%, #8134AF 100%)',
    brandBorder: 'rgba(221, 42, 123, 0.45)',
    icon: (
      <svg
        className="w-[17px] h-[17px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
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
    name: 'Facebook',
    description:
      'Messenger, page comments and click-to-Messenger ad replies, routed to the right teammate.',
    color: '#1877F2',
    brandBg: '#1877F2',
    brandBorder: '#1565D8',
    icon: (
      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.9 1.44 5.49 3.7 7.18V22l3.4-1.87c.91.25 1.88.39 2.9.39 5.52 0 10-4.14 10-9.27S17.52 2 12 2Zm1 12.46-2.55-2.72-4.98 2.72 5.48-5.82 2.61 2.72 4.92-2.72-5.48 5.82Z" />
      </svg>
    ),
  },
  {
    name: 'Voice',
    description:
      'A voice AI agent that answers calls, books and reschedules, then hands off to your team on the same customer record.',
    color: '#7C3AED',
    brandBg: '#7C3AED',
    brandBorder: '#6D28D9',
    soon: true,
    icon: <Phone className="w-[17px] h-[17px]" strokeWidth={2} />,
  },
]

const CHANNEL_BADGE: Record<ChannelName, { dot: string; bg: string; text: string }> = {
  WhatsApp: { dot: '#16A34A', bg: '#ECFDF5', text: '#166534' },
  Instagram: { dot: '#E11D48', bg: '#FFF1F2', text: '#9F1239' },
  Facebook: { dot: '#2563EB', bg: '#EFF6FF', text: '#1E40AF' },
  Voice: { dot: '#7C3AED', bg: '#F5F3FF', text: '#5B21B6' },
}

const TIMELINE_EVENTS: {
  channel: ChannelName
  time: string
  preview?: boolean
  body: React.ReactNode
}[] = [
  {
    channel: 'Instagram',
    time: 'Mon 10:12',
    body: (
      <>
        Commented <span className="font-semibold text-[#0A0A0A]">“SMILE”</span> on the whitening
        offer. A flow moved the chat to WhatsApp.
      </>
    ),
  },
  {
    channel: 'Instagram',
    time: 'Mon 10:14',
    body: 'Asked for a check-up slot. AI offered Thursday 4 pm on WhatsApp.',
  },
  {
    channel: 'WhatsApp',
    time: 'Mon 18:40',
    body: (
      <>
        Booked a <span className="font-semibold text-[#0A0A0A]">cleaning</span> for Thursday 4 pm
        and paid the advance by UPI.
      </>
    ),
  },
  {
    channel: 'WhatsApp',
    time: 'Wed 09:05',
    body: 'Appointment reminder sent with an approved template.',
  },
  {
    channel: 'Facebook',
    time: 'Fri 11:30',
    body: 'Commented "Loved it!" on the clinic page post. A flow sent a review link.',
  },
  {
    channel: 'Voice',
    time: 'Sat 14:20',
    preview: true,
    body: 'Called to reschedule. The voice agent booked Monday 11 am and saved the call summary here.',
  },
]

export function ChannelsSection() {
  const { ref: tlRef, isVisible: tlIn } = useDownScrollReveal<HTMLDivElement>(true, 0.12)
  const [focus, setFocus] = useState<ChannelName | null>(null)

  return (
    <section id="channels">
      <BlueprintFrame className="py-20 max-[720px]:py-12 px-8 max-[720px]:px-4">
        <FadeUp distance={10}>
          <div className="grid grid-cols-[1.15fr_0.85fr] max-[980px]:grid-cols-1 gap-10 items-center mb-12">
            <div>
              <SectionEyebrow label="Parsona AI & Channels" />
              <h2
                className={`${SERIF_FONT} text-[clamp(34px,4vw,50px)] font-normal tracking-[-0.025em] leading-[1.06] text-[#0A0A0A] text-balance`}
              >
                One customer, three apps, and one unified timeline
              </h2>
              <p className="mt-4 text-[16.5px] text-[#52525B] max-w-[520px] leading-[1.6]">
                People do not stay on one channel, so your records should not either. Parsona
                merges every message, comment, order and, soon, every call into one history per
                customer.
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
              label="Omnichannel AI Agent Visual"
              hint="4:3 illustration or channel routing screenshot"
              aspectClass="aspect-[4/3]"
            />
          </div>
        </FadeUp>

        {/* Unified Architectural Blueprint Split Panel */}
        <div className="border border-[#E5E5E5] rounded-[10px] overflow-hidden bg-white shadow-[var(--shadow-card)] grid grid-cols-[0.92fr_1.08fr] max-[980px]:grid-cols-1">
          {/* Left: Flush Channel Selector Rail */}
          <div className="flex flex-col border-r max-[980px]:border-r-0 max-[980px]:border-b border-[#E5E5E5] bg-white">
            <div className="px-5 py-3.5 border-b border-[#E5E5E5] bg-[#FAFAFA] flex items-center justify-between gap-2">
              <span className={`${MONO_FONT} text-[11px] font-medium uppercase tracking-[0.08em] text-[#52525B]`}>
                Connected Channels
              </span>
              <span className={`${MONO_FONT} text-[11px] text-[#71717A]`}>
                {focus ? `Filter: ${focus}` : 'All 4'}
              </span>
            </div>

            <ul className="divide-y divide-[#E5E5E5] flex-1">
              {CHANNELS.map((ch) => {
                const active = focus === ch.name
                return (
                  <li key={ch.name}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFocus((prev) => (prev === ch.name ? null : ch.name))}
                      onMouseEnter={() => setFocus(ch.name)}
                      onMouseLeave={() => setFocus(null)}
                      onFocus={() => setFocus(ch.name)}
                      onBlur={() => setFocus(null)}
                      className={`relative w-full text-left px-5 py-4 grid grid-cols-[36px_1fr] gap-3.5 items-start cursor-pointer transition-colors duration-150 ${
                        active ? 'bg-[#FAFAFA]' : 'bg-white hover:bg-[#FAFAFA]/70'
                      }`}
                    >
                      {/* Left active accent bar */}
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-[2.5px] transition-opacity duration-150"
                        style={{
                          backgroundColor: ch.color,
                          opacity: active ? 1 : 0,
                        }}
                      />

                      <span
                        className="w-9 h-9 rounded-[8px] border grid place-items-center shrink-0 text-white shadow-xs transition-transform duration-150"
                        style={{
                          background: ch.brandBg,
                          borderColor: ch.brandBorder,
                        }}
                      >
                        {ch.icon}
                      </span>

                      <span className="block min-w-0">
                        <span className="flex items-center gap-2 flex-wrap">
                          <span className={`${DISPLAY_FONT} text-[15.5px] font-semibold text-[#0A0A0A]`}>
                            {ch.name}
                          </span>
                          {ch.soon && (
                            <span
                              className={`${MONO_FONT} font-medium text-[10px] tracking-[0.06em] uppercase px-2 py-0.5 rounded-[4px] bg-[#F5F3FF] border border-[#DDD6FE] text-[#5B21B6]`}
                            >
                              Coming soon
                            </span>
                          )}
                        </span>
                        <span className="block text-[13.5px] text-[#52525B] mt-1 leading-[1.5]">
                          {ch.description}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="px-5 py-3 border-t border-[#E5E5E5] bg-[#FAFAFA] flex items-center justify-between gap-2">
              <p className={`${MONO_FONT} text-[11px] text-[#71717A]`}>
                Hover or tap a channel to filter its events.
              </p>
              {focus && (
                <button
                  type="button"
                  onClick={() => setFocus(null)}
                  className={`${MONO_FONT} text-[11px] font-medium text-[#0A0A0A] underline underline-offset-4 cursor-pointer shrink-0`}
                >
                  Show all
                </button>
              )}
            </div>
          </div>

          {/* Right: Unified Customer Timeline */}
          <div ref={tlRef} className="bg-white flex flex-col">
            <div className="px-6 max-[720px]:px-4 py-4 border-b border-[#E5E5E5] bg-[#FAFAFA] flex justify-between items-center gap-3 flex-wrap">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  aria-hidden="true"
                  className={`w-9 h-9 rounded-full bg-[#0A0A0A] text-white grid place-items-center ${DISPLAY_FONT} text-[12.5px] font-semibold shrink-0`}
                >
                  AS
                </span>
                <div className="min-w-0">
                  <h3 className={`${DISPLAY_FONT} text-[16px] font-semibold text-[#0A0A0A] leading-tight`}>
                    Aanya Sharma
                  </h3>
                  <p className={`${MONO_FONT} text-[11px] text-[#71717A] mt-0.5`}>
                    Unified contact record
                  </p>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 ${MONO_FONT} font-medium text-[11px] px-2.5 py-1 rounded-[5px] bg-white border border-[#E5E5E5] text-[#0A0A0A]`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                3 apps + voice · 1 history
              </span>
            </div>

            <ol className="list-none relative px-6 max-[720px]:px-4 py-4 flex-1">
              <span
                aria-hidden="true"
                className={`absolute left-[31px] max-[720px]:left-[23px] top-7 bottom-7 w-px bg-[#E5E5E5] transition-opacity duration-500 ${
                  tlIn ? 'opacity-100' : 'opacity-0'
                }`}
              />
              {TIMELINE_EVENTS.map((ev, idx) => {
                const isHighlighted = focus !== null && focus === ev.channel
                const dim = focus !== null && focus !== ev.channel
                const badge = CHANNEL_BADGE[ev.channel]
                return (
                  <li key={idx}>
                    <div
                      className={`relative py-2.5 pl-7 pr-3 rounded-[6px] transition-all duration-200 ${
                        dim ? 'opacity-25' : isHighlighted ? 'bg-[#FAFAFA] opacity-100' : 'opacity-100'
                      }`}
                    >
                      <span
                        className="absolute left-[2px] top-[17px] w-[11px] h-[11px] rounded-full border-2 border-white ring-1 ring-[#E5E5E5]"
                        style={{ backgroundColor: badge.dot }}
                        aria-hidden="true"
                      />
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`inline-block ${MONO_FONT} font-medium text-[10px] uppercase tracking-[0.04em] px-1.5 py-[1px] rounded-[4px]`}
                          style={{ backgroundColor: badge.bg, color: badge.text }}
                        >
                          {ev.channel}
                        </span>
                        <time className={`${MONO_FONT} text-[11px] text-[#71717A]`}>
                          {ev.time}
                          {ev.preview && ' · Preview'}
                        </time>
                      </div>
                      <p className="text-[13.5px] text-[#27272A] mt-1 leading-[1.55]">
                        {ev.body}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>

        {/* Light Iridescent Feature Callout Strip (Intercom Fin 4 style) */}
        <div className="relative overflow-hidden mt-14 bg-[#D5DCE4] text-[#0A0A0A] rounded-[10px] border border-[#E5E5E5] p-6 max-[720px]:p-5 grid grid-cols-[260px_1fr_auto] max-[900px]:grid-cols-1 gap-6 items-center">
          <Image
            src="/images/iridescent-orb.webp"
            alt=""
            width={2544}
            height={1904}
            unoptimized
            aria-hidden="true"
            className="pointer-events-none select-none absolute left-[4%] top-[74%] w-[250%] max-w-none -translate-y-1/2 -scale-x-100 md:left-[22%] md:top-[55%] md:w-[150%] lg:left-[-17%] lg:w-[147%] lg:-translate-y-[41.5%]"
          />

          <MediaPlaceholder
            type="video"
            dark
            label="Voice AI Teaser Video"
            hint="16:9 clip"
            aspectClass="aspect-[16/9]"
            className="relative z-10 shadow-md"
          />
          <div className="relative z-10">
            <span
              className={`inline-flex items-center gap-1.5 ${MONO_FONT} text-[10.5px] uppercase tracking-[0.1em] text-[#3F3F46]`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
              Coming soon to early-access teams
            </span>
            <h3 className={`${SERIF_FONT} text-[30px] font-normal tracking-[-0.02em] mt-0.5 text-[#0A0A0A]`}>
              Introducing Parsona Voice AI
            </h3>
            <p className="text-[14.5px] text-[#3F3F46] mt-1 max-w-[440px]">
              Answer inbound calls 24/7, book appointments, and sync every call transcript directly
              to the same WhatsApp and CRM timeline.
            </p>
          </div>
          <a href="#waitlist" className={`${BTN_PRIMARY} relative z-10 shrink-0 max-[900px]:w-full`}>
            <span>Get early access</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </BlueprintFrame>
    </section>
  )
}
