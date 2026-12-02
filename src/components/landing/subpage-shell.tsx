'use client'

import React from 'react'
import { MotionConfig } from 'framer-motion'
import './landing-theme.css'
import { Navbar } from './navbar'
import { Footer } from './footer'

export function SubpageShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="landing-page-root w-full min-h-screen bg-white text-[#0A0A0A] [font-family:var(--font-body)] text-[16px] leading-[1.55] antialiased overflow-x-clip">
        <Navbar />
        <main id="top">{children}</main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
