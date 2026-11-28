'use client'

import React from 'react'
import { ArrowRight, CheckCircle2, MessageCircle, MessagesSquare } from 'lucide-react'
import { BTN_PRIMARY, BTN_SECONDARY, DISPLAY_FONT, MONO_FONT } from './shared'
import { FadeUp, StaggerGroup, StaggerItem } from './motion'

const ONBOARDING_STEPS = [
  {
    num: '01',
    bg: 'bg-[var(--brand-primary)] text-white',
    title: 'Connect your number',
    desc: 'We guide you through the official Meta setup.',
    time: '10 min',
  },
  {
    num: '02',
    bg: 'bg-[var(--surface-lavender)] text-[var(--accent-text)]',
    title: 'Import your contacts',
    desc: 'CSV upload or store sync, duplicates merged.',
    time: '5 min',
  },
  {
    num: '03',
    bg: 'bg-[var(--surface-green)] text-[var(--brand-primary)]',
    title: 'Switch on your first flow',
    desc: 'Start from a ready-made template.',
    time: 'Today',
  },
]

export function CtaSection() {
  return (
    <section className="pt-28 max-[980px]:pt-20">
      <div className="max-w-[1240px] mx-auto px-6 max-[720px]:px-4">
        <FadeUp distance={16}>
          <div className="grid grid-cols-[1.15fr_1fr] max-[1100px]:grid-cols-1 gap-10 items-center p-12 max-[1100px]:p-8 max-[720px]:p-6 bg-white border border-[var(--border)] rounded-[20px] shadow-[var(--shadow-card)] overflow-hidden">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center -space-x-1.5">
                  <span className="w-9 h-9 rounded-full bg-[var(--surface-green)] border-2 border-white grid place-items-center text-[var(--brand-primary)]">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[var(--surface-secondary)] border-2 border-white grid place-items-center text-[var(--text-heading)]">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[var(--info-bg)] border-2 border-white grid place-items-center text-[var(--info)]">
                    <MessagesSquare className="w-4 h-4" />
                  </span>
                </div>
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 ${MONO_FONT} font-medium text-[11.5px] bg-[var(--surface-secondary)] border border-[var(--border)] text-[var(--text-secondary)]`}
                >
                  + AI, CRM &amp; flows
                </span>
              </div>

              <h2
                className={`${DISPLAY_FONT} text-[clamp(28px,3.2vw,40px)] font-bold tracking-[-0.03em] leading-[1.12] text-balance text-[var(--text-heading)]`}
              >
                Start with one number.{' '}
                <span className="text-[var(--brand-primary)]">Grow to every channel.</span>
              </h2>
              <p className="mt-4 max-w-[500px] text-[var(--text-body)] text-[17px] max-[720px]:text-[16px] leading-[1.6]">
                Connect WhatsApp in about 10 minutes, then add Instagram, Facebook and soon voice
                calls when you are ready.
              </p>

              <div className="flex gap-3 flex-wrap mt-7">
                <a href="#waitlist" className={`${BTN_PRIMARY} group`}>
                  <span>Join the waitlist</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a href="#pricing" className={BTN_SECONDARY}>
                  View plans
                </a>
              </div>

              <div className="flex gap-4 flex-wrap mt-6">
                {['Early access soon', 'Priority onboarding', 'Official WhatsApp API'].map(
                  (item) => (
                    <span
                      key={item}
                      className={`inline-flex items-center gap-1.5 ${MONO_FONT} font-medium text-[11.5px] text-[var(--text-secondary)]`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
                      <span>{item}</span>
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="bg-[var(--surface-secondary)] border border-[var(--border)] rounded-[14px] p-6 max-[720px]:p-4">
              <h4
                className={`${MONO_FONT} font-medium text-[11.5px] tracking-[0.07em] uppercase text-[var(--text-muted)] mb-2`}
              >
                What happens next
              </h4>
              <StaggerGroup stagger={0.06} delay={0.04} className="divide-y divide-[var(--border)]">
                {ONBOARDING_STEPS.map((step) => (
                  <StaggerItem
                    key={step.num}
                    className="grid grid-cols-[38px_1fr_auto] max-[720px]:grid-cols-[38px_1fr] gap-3.5 items-center py-3.5"
                  >
                    <span
                      className={`w-[38px] h-[38px] rounded-[9px] grid place-items-center ${MONO_FONT} font-semibold text-[13px] ${step.bg}`}
                    >
                      {step.num}
                    </span>
                    <div>
                      <b
                        className={`block ${DISPLAY_FONT} text-[16px] font-semibold tracking-[-0.015em] leading-[1.25] text-[var(--text-heading)]`}
                      >
                        {step.title}
                      </b>
                      <small className="text-[var(--text-secondary)] text-[13.5px]">
                        {step.desc}
                      </small>
                    </div>
                    <span
                      className={`max-[720px]:hidden ${MONO_FONT} font-medium text-[11px] bg-white border border-[var(--border)] rounded-full px-2.5 py-0.5 text-[var(--brand-primary)]`}
                    >
                      {step.time}
                    </span>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
