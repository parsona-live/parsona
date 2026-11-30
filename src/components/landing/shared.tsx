'use client'

import React from 'react'
import { Image as ImageIcon, Play } from 'lucide-react'
import { ParsonaLogoMark } from '@/components/ui/parsona-logo'

export const SERIF_FONT = '[font-family:var(--font-serif-display)]'
export const DISPLAY_FONT = '[font-family:var(--font-display)]'
export const MONO_FONT = '[font-family:var(--font-lmono)]'

export const BTN_BASE =
  'inline-flex items-center justify-center gap-2 h-10 px-4 rounded-[6px] font-medium text-[14px] border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-55'

export const BTN_PRIMARY = `${BTN_BASE} bg-[#0A0A0A] text-white border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white active:bg-black`
export const BTN_DARK = BTN_PRIMARY
export const BTN_SECONDARY = `${BTN_BASE} bg-white text-[#0A0A0A] border-[#E5E5E5] hover:bg-[#F7F7F7] hover:border-[#D4D4D4]`
export const BTN_OUTLINE = BTN_SECONDARY
export const BTN_GREEN = `${BTN_BASE} bg-white text-[#0A0A0A] border-white hover:bg-[#F4F4F5] font-medium`
export const BTN_SM = '!h-9 !px-3.5 !text-[13.5px]'

export function ParsonaMark({
  variant = 'dark',
  className = '',
}: {
  variant?: 'dark' | 'green' | 'inverse'
  className?: string
}) {
  const isInverse = variant === 'green' || variant === 'inverse'
  return <ParsonaLogoMark variant={isInverse ? 'inverse' : 'primary'} size={30} className={className} />
}

interface SectionEyebrowProps {
  label: string
  align?: 'center' | 'left'
  className?: string
}

export function SectionEyebrow({
  label,
  align = 'left',
  className = '',
}: SectionEyebrowProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 ${
        align === 'center' ? 'justify-center mx-auto' : ''
      } mb-3.5 ${MONO_FONT} text-[11px] font-medium tracking-[0.1em] uppercase text-[#52525B] ${className}`}
    >
      <span className="w-1.5 h-1.5 bg-[#2563EB] shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

export function SectionPill({ label }: { label: string; count?: number; bgClass?: string; dotClass?: string }) {
  return <SectionEyebrow label={label} align="center" />
}

export function HighlightBubble({
  children,
  className = '',
}: {
  children: React.ReactNode
  bgClass?: string
  trigger?: 'mount' | 'inView'
  delay?: number
  className?: string
}) {
  return <span className={className}>{children}</span>
}

/**
 * Architectural blueprint section wrapper with vertical outer guide rails and corner nodes.
 */
export function BlueprintFrame({
  children,
  className = '',
  topBorder = true,
  corners = true,
}: {
  children: React.ReactNode
  className?: string
  topBorder?: boolean
  corners?: boolean
}) {
  return (
    <div className={topBorder ? 'border-t border-[#E5E5E5]' : ''}>
      <div
        className={`relative max-w-[1200px] mx-auto border-x border-[#E5E5E5] bg-white ${className}`}
      >
        {corners && (
          <>
            <span
              aria-hidden="true"
              className="hidden min-[1220px]:block absolute -top-[3px] -left-[3px] w-[6px] h-[6px] bg-[#10B981]"
            />
            <span
              aria-hidden="true"
              className="hidden min-[1220px]:block absolute -top-[3px] -right-[3px] w-[6px] h-[6px] bg-[#10B981]"
            />
          </>
        )}
        {children}
      </div>
    </div>
  )
}

interface MediaPlaceholderProps {
  type?: 'image' | 'video'
  label: string
  hint?: string
  aspectClass?: string
  className?: string
  dark?: boolean
}

/**
 * Clean architectural placeholder for product screenshots, editorial photography, or video demos.
 */
export function MediaPlaceholder({
  type = 'image',
  label,
  hint,
  aspectClass = 'aspect-[16/9]',
  className = '',
  dark = false,
}: MediaPlaceholderProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[8px] border flex flex-col items-center justify-center text-center p-6 ${aspectClass} ${
        dark
          ? 'bg-[#141414] border-[#262626] text-white'
          : 'bg-[#F7F7F7] border-[#E5E5E5] text-[#0A0A0A]'
      } ${className}`}
    >
      {/* Subtle blueprint cross-grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: dark
            ? 'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(10,10,10,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.04) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-[360px]">
        <div
          className={`w-10 h-10 rounded-full border grid place-items-center mb-3 ${
            dark
              ? 'bg-[#0A0A0A] border-[#333333] text-white'
              : 'bg-white border-[#E5E5E5] text-[#0A0A0A] shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
          }`}
        >
          {type === 'video' ? (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          ) : (
            <ImageIcon className="w-4 h-4" />
          )}
        </div>
        <span
          className={`${MONO_FONT} text-[11px] font-medium uppercase tracking-[0.08em] ${
            dark ? 'text-[#E5E5E5]' : 'text-[#0A0A0A]'
          }`}
        >
          {label}
        </span>
        {hint && (
          <span
            className={`mt-1 text-[12.5px] leading-[1.45] ${
              dark ? 'text-[#A1A1AA]' : 'text-[#71717A]'
            }`}
          >
            {hint}
          </span>
        )}
      </div>
    </div>
  )
}

