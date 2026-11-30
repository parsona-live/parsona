'use client'

import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import {
  BlueprintFrame,
  BTN_PRIMARY,
  BTN_SECONDARY,
  MONO_FONT,
  SectionEyebrow,
  SERIF_FONT,
} from './shared'
import { EASE, FadeUp, StaggerGroup, StaggerItem } from './motion'

interface PricingTier {
  name: string
  monthlyPrice?: string
  yearlyPrice?: string
  customHeadline?: string
  highlight: string
  description: string
  features: string[]
  ctaLabel: string
  ctaHref: string
  popular?: boolean
}

const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Starter',
    monthlyPrice: '₹1,499',
    yearlyPrice: '₹1,199',
    highlight: '2,000 contacts · 1 WhatsApp number',
    description: 'For solo founders and small shops starting with WhatsApp automation.',
    features: [
      '1 official WhatsApp Business number',
      'Up to 3 team members in shared inbox',
      '2,000 contacts with tags & notes',
      'Basic rule-based flow automations',
      'Order & delivery template updates',
      'Email support & standard onboarding',
    ],
    ctaLabel: 'Join waitlist',
    ctaHref: '#waitlist',
  },
  {
    name: 'Growth',
    monthlyPrice: '₹4,999',
    yearlyPrice: '₹3,999',
    highlight: '5,000 AI replies · 25,000 contacts',
    description: 'For growing teams handling high volume across WhatsApp, Instagram & Facebook.',
    features: [
      'Everything in Starter',
      '3 WhatsApp numbers + Instagram & Facebook',
      'Up to 10 team members',
      'Full visual flow builder & broadcast campaigns',
      'Built-in CRM pipeline & automated stages',
      'Priority live chat support',
    ],
    ctaLabel: 'Join waitlist',
    ctaHref: '#waitlist',
    popular: true,
  },
  {
    name: 'Custom',
    customHeadline: 'Contact sales',
    highlight: 'Unlimited channels & custom AI volume',
    description: 'For agencies, multi-brand businesses, and complex custom workflows.',
    features: [
      'Unlimited WhatsApp, Instagram & Facebook',
      'Unlimited team members & contacts',
      'Full flow builder, webhooks & API access',
      'CRM pipeline with custom objects',
      'Multi-brand workspace & custom integrations',
      'Dedicated account manager & SLA',
    ],
    ctaLabel: 'Contact sales',
    ctaHref: '#waitlist',
  },
]

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section id="pricing">
      <BlueprintFrame className="py-20 max-[720px]:py-12 px-8 max-[720px]:px-4">
        <FadeUp distance={10}>
          <div className="max-w-[640px] mx-auto text-center">
            <SectionEyebrow label="Pricing" align="center" />
            <h2
              className={`${SERIF_FONT} text-[clamp(36px,4.2vw,54px)] font-normal tracking-[-0.025em] leading-[1.06] text-[#0A0A0A]`}
            >
              Transparent pricing
            </h2>
            <p className="mt-4 text-[16.5px] text-[#52525B] max-w-[500px] mx-auto leading-[1.6]">
              Early-access waitlist pricing in INR — lock in founding-team rates before public
              launch.
            </p>
          </div>
        </FadeUp>

        {/* Monthly / Yearly Toggle */}
        <FadeUp delay={0.06} distance={8} className="flex flex-col items-center mt-8">
          <div
            className="relative flex w-fit mx-auto border border-[#E5E5E5] rounded-[8px] p-1 bg-[#FAFAFA]"
            role="group"
            aria-label="Billing period"
          >
            <button
              id="b-m"
              type="button"
              aria-pressed={!isYearly}
              onClick={() => setIsYearly(false)}
              className={`relative z-10 h-8 px-4 rounded-[5px] font-medium text-[13px] cursor-pointer transition-colors ${
                !isYearly ? 'text-white' : 'text-[#52525B] hover:text-[#0A0A0A]'
              }`}
            >
              {!isYearly && (
                <motion.span
                  layoutId="pricing-billing-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-[5px] bg-[#0A0A0A]"
                />
              )}
              Monthly
            </button>
            <button
              id="b-y"
              type="button"
              aria-pressed={isYearly}
              onClick={() => setIsYearly(true)}
              className={`relative z-10 h-8 px-4 rounded-[5px] font-medium text-[13px] cursor-pointer transition-colors ${
                isYearly ? 'text-white' : 'text-[#52525B] hover:text-[#0A0A0A]'
              }`}
            >
              {isYearly && (
                <motion.span
                  layoutId="pricing-billing-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-[5px] bg-[#0A0A0A]"
                />
              )}
              Yearly
              <span className={`${MONO_FONT} text-[11px] ml-1.5 opacity-80`}>-20%</span>
            </button>
          </div>
          <span className={`mt-2.5 ${MONO_FONT} text-[11px] text-[#71717A]`}>
            PRICES IN INR{isYearly ? ' · BILLED ANNUALLY' : ''}
          </span>
        </FadeUp>

        {/* 3-Column Architectural Pricing Grid */}
        <StaggerGroup
          stagger={0.05}
          className="mt-10 grid grid-cols-3 max-[980px]:grid-cols-1 border-t border-l border-[#E5E5E5]"
        >
          {PRICING_TIERS.map((tier) => {
            const price = isYearly ? tier.yearlyPrice : tier.monthlyPrice

            return (
              <StaggerItem key={tier.name} className="flex">
                <article
                  className={`w-full flex flex-col border-r border-b border-[#E5E5E5] p-7 max-[720px]:p-6 ${
                    tier.popular ? 'bg-[#FAFAFA]' : 'bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className={`${SERIF_FONT} text-[24px] font-normal tracking-[-0.02em] text-[#0A0A0A]`}>
                      {tier.name}
                    </h3>
                    {tier.popular && (
                      <span
                        className={`${MONO_FONT} font-medium text-[10px] tracking-[0.06em] uppercase bg-[#ECFDF5] text-[#166534] border border-[#BBF7D0] rounded-[4px] px-2 py-0.5`}
                      >
                        Recommended
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-2 flex-wrap min-h-[44px]">
                    {price ? (
                      <>
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={price}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16, ease: EASE }}
                            className={`${SERIF_FONT} text-[42px] font-normal tracking-[-0.025em] leading-none text-[#0A0A0A] tabular-nums inline-block`}
                          >
                            {price}
                          </motion.span>
                        </AnimatePresence>
                        <span className="text-[13.5px] text-[#71717A] font-medium">/ month</span>
                        {isYearly && tier.monthlyPrice && (
                          <span
                            className={`${MONO_FONT} text-[12px] text-[#A1A1AA] line-through ml-1`}
                          >
                            {tier.monthlyPrice}
                          </span>
                        )}
                      </>
                    ) : (
                      <span
                        className={`${SERIF_FONT} text-[36px] font-normal tracking-[-0.025em] leading-[1.1] text-[#0A0A0A]`}
                      >
                        {tier.customHeadline}
                      </span>
                    )}
                  </div>

                  <p className={`mt-3 ${MONO_FONT} text-[12px] font-medium text-[#0A0A0A]`}>
                    {tier.highlight}
                  </p>

                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[#52525B] min-h-[44px]">
                    {tier.description}
                  </p>

                  <ul className="mt-6 flex-1 border-t border-[#E5E5E5] divide-y divide-[#E5E5E5]">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 py-3 text-[13.5px] leading-[1.45] text-[#3F3F46]"
                      >
                        <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" strokeWidth={2.2} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-1">
                    <a
                      href={tier.ctaHref}
                      className={`${tier.popular ? BTN_PRIMARY : BTN_SECONDARY} w-full`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerGroup>
      </BlueprintFrame>
    </section>
  )
}
