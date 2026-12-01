'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import { ArrowRight, Menu, X } from 'lucide-react'
import { BTN_PRIMARY, BTN_SM, MONO_FONT, ParsonaMark, SERIF_FONT } from './shared'

const NAV_LINKS = [
  { href: '#platform', pageHref: '/features', id: 'platform', label: 'Product' },
  { href: '#channels', pageHref: '/channels', id: 'channels', label: 'Channels' },
  { href: '#automation', pageHref: '/features#automation', id: 'automation', label: 'Workflows' },
  { href: '#use-cases', pageHref: '/channels#use-cases', id: 'use-cases', label: 'Use cases' },
  { href: '#pricing', pageHref: '/pricing', id: 'pricing', label: 'Pricing' },
  { href: '#faq', pageHref: '/faq', id: 'faq', label: 'FAQ' },
]

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Navbar({ user: _user }: { user?: User | null }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [bannerVisible, setBannerVisible] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Top Announcement Bar */}
      {bannerVisible && (
        <div className="relative overflow-hidden bg-[#D5DCE4] text-[#0A0A0A] border-b border-[#E5E5E5] pl-4 pr-9 sm:px-10 py-2 text-center">
          <Image
            src="/images/iridescent-orb.webp"
            alt=""
            width={2544}
            height={1904}
            unoptimized
            aria-hidden="true"
            className="pointer-events-none select-none absolute left-[-18%] top-[55%] w-[56%] max-w-none -translate-y-1/2 rotate-[18deg] opacity-85 lg:left-[-8%] lg:w-[38%]"
          />
          <Image
            src="/images/iridescent-orb.webp"
            alt=""
            width={2544}
            height={1904}
            unoptimized
            aria-hidden="true"
            className="pointer-events-none select-none absolute right-[-16%] top-[35%] w-[56%] max-w-none -translate-y-1/2 -scale-x-100 -rotate-[28deg] opacity-85 lg:right-[-6%] lg:w-[38%]"
          />
          <a
            href="#waitlist"
            className={`relative z-10 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 ${MONO_FONT} text-[11px] sm:text-[11.5px] tracking-[0.02em] text-[#27272A] hover:text-[#0A0A0A] transition-colors`}
          >
            <span>Early access opening soon for founding teams — Priority onboarding included.</span>
            <span className="underline underline-offset-4 text-[#0A0A0A] font-semibold">Join the waitlist</span>
            <ArrowRight className="w-3 h-3" />
          </a>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-[4px] grid place-items-center text-[#3F3F46] hover:text-[#0A0A0A] hover:bg-black/5 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E5E5]">
        <div className="max-w-[1200px] mx-auto px-6 max-[720px]:px-4 flex items-center justify-between h-16 gap-6">
          {/* Brand */}
          <Link
            href="/"
            onClick={(e) => {
              setActiveId('')
              setMobileMenuOpen(false)
              if (window.location.pathname === '/') {
                e.preventDefault()
                if (window.location.hash) {
                  window.history.replaceState(null, '', '/')
                }
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
            className={`flex items-center gap-2.5 ${SERIF_FONT} text-[22px] font-normal tracking-[-0.025em] text-[#0A0A0A] shrink-0`}
            aria-label="Parsona home"
          >
            <ParsonaMark variant="dark" className="!rounded" />
            <span>Parsona</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main" className="hidden min-[981px]:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const targetHref = isHome ? link.href : link.pageHref
              const isActive = isHome ? activeId === link.id : pathname === link.pageHref
              return (
                <Link
                  key={link.href}
                  href={targetHref}
                  onClick={() => setActiveId(link.id)}
                  className={`px-3 py-1.5 rounded-[6px] text-[13.5px] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#0A0A0A] font-semibold bg-[#F4F4F5]'
                      : 'text-[#52525B] font-medium hover:text-[#0A0A0A] hover:bg-[#F7F7F7]'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden min-[981px]:flex items-center gap-2 shrink-0">
            <Link
              href={isHome ? '#waitlist' : '/#waitlist'}
              className={`${BTN_PRIMARY} ${BTN_SM} !bg-[#0A0A0A] !text-white !border-[#0A0A0A] hover:!bg-[#0A0A0A] hover:!text-white`}
            >
              <span>Join waitlist</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            id="burger"
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="hidden max-[980px]:inline-flex items-center justify-center w-9 h-9 rounded-[6px] text-[#0A0A0A] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            id="nav"
            aria-label="Mobile navigation"
            className="min-[981px]:hidden bg-white border-t border-[#E5E5E5] px-5 pt-3 pb-6"
          >
            <div className="flex flex-col divide-y divide-[#E5E5E5]">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={isHome ? link.href : link.pageHref}
                  onClick={() => {
                    setActiveId(link.id)
                    setMobileMenuOpen(false)
                  }}
                  className="py-3.5 text-[15px] font-medium text-[#0A0A0A]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href={isHome ? '#waitlist' : '/#waitlist'}
                onClick={() => setMobileMenuOpen(false)}
                className={`${BTN_PRIMARY} w-full !bg-[#0A0A0A] !text-white !border-[#0A0A0A] hover:!bg-[#0A0A0A] hover:!text-white`}
              >
                <span>Join waitlist</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
