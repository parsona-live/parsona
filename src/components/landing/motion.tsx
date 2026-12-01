'use client'

import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export const EASE = [0.22, 1, 0.36, 1] as const
export const VIEWPORT = { once: true, amount: 0.15 } as const

let trackerInitialized = false
let lastScrollY = 0
let scrollDirection: 'down' | 'up' = 'down'

function ensureScrollTracker() {
  if (trackerInitialized || typeof window === 'undefined') return
  trackerInitialized = true
  lastScrollY = window.scrollY
  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY
      if (y <= 2) {
        scrollDirection = 'down'
      } else if (y < lastScrollY - 1) {
        scrollDirection = 'up'
      } else if (y > lastScrollY + 1) {
        scrollDirection = 'down'
      }
      lastScrollY = y
    },
    { passive: true },
  )
}

export function getScrollDirection(): 'down' | 'up' {
  ensureScrollTracker()
  return scrollDirection
}

export function useDownScrollReveal<T extends Element>(enabled = true, threshold = 0.12) {
  const ref = useRef<T | null>(null)
  const [state, setState] = useState<{ isVisible: boolean; instant: boolean }>(() => {
    const noObserver =
      typeof window !== 'undefined' && typeof IntersectionObserver === 'undefined'
    return !enabled || noObserver
      ? { isVisible: true, instant: false }
      : { isVisible: false, instant: false }
  })

  useEffect(() => {
    if (!enabled) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    ensureScrollTracker()

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        const scrollingUp = getScrollDirection() === 'up' || entry.boundingClientRect.top < 0
        setState({ isVisible: true, instant: scrollingUp })
        io.disconnect()
      },
      { threshold },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [enabled, threshold])

  return { ref, ...state }
}

const RevealInstantContext = createContext(false)

interface TextRevealProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
  trigger?: 'mount' | 'inView'
}

/**
 * Clean, crisp headline text renderer (removed gimmicky word-by-word blur-masking).
 */
export function TextReveal({
  text,
  className = '',
}: TextRevealProps) {
  return <span className={className}>{text}</span>
}

interface FadeUpProps {
  children: React.ReactNode
  className?: string
  delay?: number
  distance?: number
  duration?: number
  trigger?: 'mount' | 'inView'
}

export function FadeUp({
  children,
  className = '',
  delay = 0,
  distance = 12,
  duration = 0.36,
  trigger = 'inView',
}: FadeUpProps) {
  const { ref, isVisible, instant } = useDownScrollReveal<HTMLDivElement>(trigger === 'inView')
  const show = trigger === 'mount' || isVisible

  return (
    <motion.div
      ref={trigger === 'inView' ? ref : undefined}
      className={className}
      initial={{ opacity: 0, y: distance }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: distance }}
      transition={instant ? { duration: 0 } : { duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

interface StaggerGroupProps {
  children: React.ReactNode
  className?: string
  stagger?: number
  delay?: number
}

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.05,
  delay = 0.02,
}: StaggerGroupProps) {
  const { ref, isVisible, instant } = useDownScrollReveal<HTMLDivElement>(true)

  return (
    <RevealInstantContext.Provider value={instant}>
      <motion.div
        ref={ref}
        className={className}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: instant ? 0 : delay,
              staggerChildren: instant ? 0 : stagger,
            },
          },
        }}
      >
        {children}
      </motion.div>
    </RevealInstantContext.Provider>
  )
}

interface StaggerItemProps {
  children: React.ReactNode
  className?: string
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  const instant = useContext(RevealInstantContext)

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: instant ? { duration: 0 } : { duration: 0.34, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
