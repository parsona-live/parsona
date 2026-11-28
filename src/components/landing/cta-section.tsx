'use client'

import React from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import {
  BlueprintFrame,
  BTN_PRIMARY,
  BTN_SECONDARY,
  MONO_FONT,
  SectionEyebrow,
  SERIF_FONT,
} from './shared'
import { FadeUp } from './motion'

export function CtaSection() {
  return (
    <section>
      <BlueprintFrame className="py-24 max-[720px]:py-14 px-8 max-[720px]:px-4">
        <FadeUp distance={12}>
          <div className="max-w-[660px] mx-auto text-center">
            <SectionEyebrow label="Get started" align="center" />
            <h2
              className={`${SERIF_FONT} text-[clamp(34px,4.2vw,52px)] font-normal tracking-[-0.025em] leading-[1.06] text-[#0A0A0A] text-balance`}
            >
              Start with one number. Grow to every channel.
            </h2>
            <p className="mt-4 max-w-[500px] mx-auto text-[#52525B] text-[16.5px] leading-[1.6]">
              Connect WhatsApp in about 10 minutes, then add Instagram, Facebook and soon voice
              calls when you are ready.
            </p>

            <div className="flex items-center justify-center gap-3 flex-wrap mt-8">
              <a href="#waitlist" className={`${BTN_PRIMARY} h-11 px-6`}>
                <span>Join waitlist</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#pricing" className={`${BTN_SECONDARY} h-11 px-6`}>
                View plans
              </a>
            </div>

            <div className="flex items-center justify-center gap-5 flex-wrap mt-7">
              {['Early access soon', 'Priority onboarding', 'Official WhatsApp API'].map(
                (item) => (
                  <span
                    key={item}
                    className={`inline-flex items-center gap-1.5 ${MONO_FONT} font-medium text-[11.5px] text-[#52525B]`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>{item}</span>
                  </span>
                )
              )}
            </div>
          </div>
        </FadeUp>
      </BlueprintFrame>
    </section>
  )
}
