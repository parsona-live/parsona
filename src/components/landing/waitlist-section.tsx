'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { validateWaitlistInput } from '@/lib/waitlist-validation'
import {
  BlueprintFrame,
  BTN_PRIMARY,
  DISPLAY_FONT,
  MONO_FONT,
  SectionEyebrow,
  SERIF_FONT,
} from './shared'
import { EASE, FadeUp } from './motion'

const LOCAL_STORAGE_KEY = 'parsona_waitlist_entries_v1'

interface StoredWaitlistEntry {
  email: string
  phoneKey: string
}

function readLocalEntries(): StoredWaitlistEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as StoredWaitlistEntry[]) : []
  } catch {
    return []
  }
}

function saveLocalEntry(entry: StoredWaitlistEntry) {
  if (typeof window === 'undefined') return
  try {
    const existing = readLocalEntries()
    const next = [...existing.slice(-19), entry]
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function WaitlistSection() {
  const [wlName, setWlName] = useState('')
  const [wlEmail, setWlEmail] = useState('')
  const [wlPhone, setWlPhone] = useState('')
  const [wlWebsite, setWlWebsite] = useState('') // honeypot
  const [wlErrors, setWlErrors] = useState<{
    name?: string
    email?: string
    phone?: string
    form?: string
    duplicate?: boolean
  }>({})
  const [wlSubmitting, setWlSubmitting] = useState(false)
  const [wlSubmitted, setWlSubmitted] = useState(false)
  const [wlFirstName, setWlFirstName] = useState('')

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (wlSubmitting) return

    const { valid, errors, normalized } = validateWaitlistInput({
      name: wlName,
      email: wlEmail,
      phone: wlPhone,
    })

    if (!valid) {
      setWlErrors(errors)
      return
    }

    const localEntries = readLocalEntries()
    const emailDupLocal = localEntries.some((item) => item.email === normalized.email)
    const phoneDupLocal = localEntries.some((item) => item.phoneKey === normalized.phoneKey)
    if (emailDupLocal || phoneDupLocal) {
      setWlErrors({
        email: emailDupLocal ? 'This email is already on the waitlist.' : undefined,
        phone: phoneDupLocal ? 'This WhatsApp number is already on the waitlist.' : undefined,
        duplicate: true,
        form:
          emailDupLocal && phoneDupLocal
            ? 'You are already on the waitlist with this email and WhatsApp number.'
            : emailDupLocal
              ? 'This email address is already registered on the waitlist.'
              : 'This WhatsApp number is already registered on the waitlist.',
      })
      return
    }

    setWlErrors({})
    setWlSubmitting(true)
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: normalized.name,
          email: normalized.email,
          phone: normalized.phone,
          website: wlWebsite,
        }),
      })

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        duplicate?: boolean
        field?: 'name' | 'email' | 'phone' | 'both'
        errors?: { name?: string; email?: string; phone?: string }
        error?: string
      }

      if (!res.ok || !data.ok) {
        if (res.status === 409 || data.duplicate) {
          const dupMsg = data.error || 'You are already registered on the waitlist.'
          setWlErrors({
            email:
              data.field === 'email' || data.field === 'both'
                ? 'This email is already on the waitlist.'
                : undefined,
            phone:
              data.field === 'phone' || data.field === 'both'
                ? 'This WhatsApp number is already on the waitlist.'
                : undefined,
            duplicate: true,
            form: dupMsg,
          })
          return
        }

        if (data.errors && Object.keys(data.errors).length > 0) {
          setWlErrors(data.errors)
        } else if (data.field && data.field !== 'both') {
          setWlErrors({ [data.field]: data.error || 'Please check this field.' })
        } else {
          setWlErrors({
            form: data.error || 'Something went wrong saving your spot. Please try again.',
          })
        }
        return
      }

      saveLocalEntry({ email: normalized.email, phoneKey: normalized.phoneKey })
      setWlFirstName(normalized.name.split(/\s+/)[0])
      setWlSubmitted(true)
    } catch {
      setWlErrors({
        form: 'Unable to reach the server. Please check your connection and try again.',
      })
    } finally {
      setWlSubmitting(false)
    }
  }

  const inputBase =
    'w-full h-11 border rounded-[6px] px-3.5 font-normal text-[14.5px] bg-white text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#0A0A0A] disabled:opacity-60 transition-colors'

  return (
    <section id="waitlist">
      <BlueprintFrame className="relative overflow-hidden py-20 max-[720px]:py-12 px-8 max-[720px]:px-4 bg-[#FAFAFA]">
        <Image
          src="/images/waitlist-dots.webp"
          alt=""
          fill
          unoptimized
          aria-hidden="true"
          className="pointer-events-none select-none object-cover object-center opacity-90"
        />

        <div className="relative z-10">
          <FadeUp distance={10}>
          <div className="max-w-[640px] mx-auto text-center">
            <SectionEyebrow label="Waitlist" align="center" />
            <h2
              className={`${SERIF_FONT} text-[clamp(34px,4vw,48px)] font-normal tracking-[-0.025em] leading-[1.06] text-[#0A0A0A]`}
            >
              Get early access. Join the waitlist.
            </h2>
            <p className="mt-4 text-[16px] text-[#52525B] max-w-[480px] mx-auto leading-[1.6]">
              Leave your details and we will email you as soon as your invite is ready.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.08} distance={12}>
          <div className="mt-10 mx-auto max-w-[580px] bg-white border border-[#E5E5E5] rounded-[10px] p-8 max-[720px]:px-5 max-[720px]:py-6 shadow-[var(--shadow-card)]">
            {!wlSubmitted ? (
              <form id="wl-form" noValidate onSubmit={handleWaitlistSubmit}>
                <input
                  type="text"
                  name="website"
                  value={wlWebsite}
                  onChange={(e) => setWlWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="mb-4">
                  <label
                    htmlFor="wl-name"
                    className={`block ${MONO_FONT} font-medium text-[11px] tracking-[0.06em] uppercase text-[#52525B] mb-1.5`}
                  >
                    Full name
                  </label>
                  <input
                    id="wl-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Aanya Sharma"
                    required
                    disabled={wlSubmitting}
                    value={wlName}
                    onChange={(e) => {
                      setWlName(e.target.value)
                      if (wlErrors.name || wlErrors.form) {
                        setWlErrors((prev) => ({
                          ...prev,
                          name: undefined,
                          form: undefined,
                          duplicate: false,
                        }))
                      }
                    }}
                    aria-invalid={!!wlErrors.name}
                    className={`${inputBase} ${wlErrors.name ? 'border-[#991B1B]' : 'border-[#E5E5E5]'}`}
                  />
                  <div
                    id="wl-name-e"
                    aria-live="polite"
                    className={`text-[#991B1B] ${MONO_FONT} text-[11px] mt-1 min-h-[16px]`}
                  >
                    {wlErrors.name}
                  </div>
                </div>

                <div className="grid grid-cols-2 max-[720px]:grid-cols-1 gap-4 max-[720px]:gap-0">
                  <div className="mb-4">
                    <label
                      htmlFor="wl-email"
                      className={`block ${MONO_FONT} font-medium text-[11px] tracking-[0.06em] uppercase text-[#52525B] mb-1.5`}
                    >
                      Work email
                    </label>
                    <input
                      id="wl-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      required
                      disabled={wlSubmitting}
                      value={wlEmail}
                      onChange={(e) => {
                        setWlEmail(e.target.value)
                        if (wlErrors.email || wlErrors.form) {
                          setWlErrors((prev) => ({
                            ...prev,
                            email: undefined,
                            form: undefined,
                            duplicate: false,
                          }))
                        }
                      }}
                      aria-invalid={!!wlErrors.email}
                      className={`${inputBase} ${
                        wlErrors.email
                          ? wlErrors.duplicate
                            ? 'border-[#92400E]'
                            : 'border-[#991B1B]'
                          : 'border-[#E5E5E5]'
                      }`}
                    />
                    <div
                      id="wl-email-e"
                      aria-live="polite"
                      className={`${wlErrors.duplicate ? 'text-[#92400E]' : 'text-[#991B1B]'} ${MONO_FONT} text-[11px] mt-1 min-h-[16px]`}
                    >
                      {wlErrors.email}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="wl-phone"
                      className={`block ${MONO_FONT} font-medium text-[11px] tracking-[0.06em] uppercase text-[#52525B] mb-1.5`}
                    >
                      WhatsApp number
                    </label>
                    <input
                      id="wl-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      required
                      disabled={wlSubmitting}
                      value={wlPhone}
                      onChange={(e) => {
                        setWlPhone(e.target.value)
                        if (wlErrors.phone || wlErrors.form) {
                          setWlErrors((prev) => ({
                            ...prev,
                            phone: undefined,
                            form: undefined,
                            duplicate: false,
                          }))
                        }
                      }}
                      aria-invalid={!!wlErrors.phone}
                      className={`${inputBase} ${
                        wlErrors.phone
                          ? wlErrors.duplicate
                            ? 'border-[#92400E]'
                            : 'border-[#991B1B]'
                          : 'border-[#E5E5E5]'
                      }`}
                    />
                    <div
                      id="wl-phone-e"
                      aria-live="polite"
                      className={`${wlErrors.duplicate ? 'text-[#92400E]' : 'text-[#991B1B]'} ${MONO_FONT} text-[11px] mt-1 min-h-[16px]`}
                    >
                      {wlErrors.phone}
                    </div>
                  </div>
                </div>

                {wlErrors.form && (
                  <div
                    role="alert"
                    className={`mb-4 rounded-[6px] border px-3.5 py-2.5 text-[13px] leading-[1.45] ${
                      wlErrors.duplicate
                        ? 'border-[#92400E]/30 bg-[#FFFBEB] text-[#92400E]'
                        : 'border-[#991B1B]/30 bg-[#FEF2F2] text-[#991B1B]'
                    }`}
                  >
                    {wlErrors.form}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={wlSubmitting}
                  className={`${BTN_PRIMARY} w-full h-11 text-[14.5px]`}
                >
                  {wlSubmitting ? (
                    <>
                      <span
                        className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"
                        aria-hidden="true"
                      />
                      <span>Saving your spot…</span>
                    </>
                  ) : (
                    <>
                      <span>Join waitlist</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p
                  className={`${MONO_FONT} text-[11px] text-[#71717A] text-center mt-3.5 leading-[1.6]`}
                >
                  No spam. Only your invite and product updates. By joining, you agree to our{' '}
                  <Link href="/terms" className="underline text-[#0A0A0A]">
                    Terms
                  </Link>
                  ,{' '}
                  <Link href="/privacy" className="underline text-[#0A0A0A]">
                    Privacy Policy
                  </Link>{' '}
                  &amp;{' '}
                  <Link href="/data-policy" className="underline text-[#0A0A0A]">
                    Data Policy
                  </Link>
                  .
                </p>
              </form>
            ) : (
              <motion.div
                id="wl-ok"
                initial={{ opacity: 0, scale: 0.98, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="text-center py-4"
              >
                <div className="w-11 h-11 rounded-full bg-[#0A0A0A] text-white grid place-items-center mx-auto mb-4">
                  <Check className="w-5 h-5" strokeWidth={2.5} />
                </div>
                <h3 className={`${DISPLAY_FONT} text-[22px] font-semibold text-[#0A0A0A]`}>
                  You’re on the list, <span id="wl-first">{wlFirstName}</span>.
                </h3>
                <p className="text-[#52525B] text-[14.5px] mt-2">
                  We’ve saved your spot and will email you when your invite is ready.
                </p>
              </motion.div>
            )}
          </div>
        </FadeUp>
        </div>
      </BlueprintFrame>
    </section>
  )
}
