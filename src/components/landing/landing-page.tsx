'use client'

import React from 'react'
import { MotionConfig } from 'framer-motion'
import type { User } from '@supabase/supabase-js'
import './landing-theme.css'
import { Navbar } from './navbar'
import { HeroSection } from './hero-section'
import { ChannelsSection } from './channels-section'
import { PlatformSection } from './platform-section'
import { AutomationSection } from './automation-section'
import { UseCasesSection } from './use-cases-section'
import { TestimonialsSection } from './testimonials-section'
import { PricingSection } from './pricing-section'
import { FaqSection } from './faq-section'
import { WaitlistSection } from './waitlist-section'
import { CtaSection } from './cta-section'
import { Footer } from './footer'

interface LandingPageViewProps {
  user?: User | null
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({ user }) => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="landing-page-root w-full min-h-screen bg-white text-[#0A0A0A] [font-family:var(--font-body)] text-[16px] leading-[1.55] antialiased overflow-x-clip">
        <Navbar user={user} />

        <main id="top">
          <HeroSection />
          <PlatformSection />
          <ChannelsSection />
          <AutomationSection />
          <UseCasesSection />
          <TestimonialsSection />
          <PricingSection />
          <FaqSection />
          <WaitlistSection />
          <CtaSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
