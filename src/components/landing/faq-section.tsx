'use client'

import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, Plus } from 'lucide-react'
import { BlueprintFrame, DISPLAY_FONT, SectionEyebrow, SERIF_FONT } from './shared'
import { EASE, FadeUp } from './motion'

const FAQ_ITEMS = [
  {
    q: 'When does early access open, and how does the waitlist work?',
    a: 'We onboard founding teams in weekly batches in the order they sign up. Joining the waitlist gives you priority workspace access, hands-on WhatsApp API setup support, and locked-in early-access pricing.',
  },
  {
    q: 'Do I need to pay or add a credit card to join the waitlist?',
    a: 'No. Joining the waitlist is completely free with zero commitment. You only pick a plan once your invite is ready and you have tested Parsona with your own team.',
  },
  {
    q: 'Will my existing WhatsApp Business number work with the official API?',
    a: 'Yes. Parsona connects through the official Meta WhatsApp Business API in about 10 minutes. You can bring an existing business number or set up a new one, with zero risk of unofficial-tool bans.',
  },
  {
    q: 'Can I review or edit AI replies before they go out to customers?',
    a: 'Yes. You choose per channel and per topic: AI draft suggestions only, automatic replies for FAQs like pricing and delivery, or full autopilot. A human teammate can take over any chat with one click.',
  },
  {
    q: 'Are Instagram, Facebook, and the upcoming Voice agent all in one inbox?',
    a: 'Yes. WhatsApp, Instagram DMs, story replies, comment-to-DM flows, and Facebook Messenger all land on one shared customer timeline from day one. Waitlist teams also get first access to Voice AI.',
  },
  {
    q: 'Can I bring in my existing contacts, product catalogue, or CRM data?',
    a: 'Yes. Upload a CSV or sync from your store or spreadsheet. Custom fields, tags, and order history are mapped automatically, and duplicates across channels are merged into one customer record.',
  },
  {
    q: 'How is my business and customer data protected?',
    a: 'All conversations and contact records are encrypted in transit and at rest, powered exclusively by official Meta APIs. Every plan includes role-based team access and audit logs, with regional hosting on Custom plans.',
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq">
      <BlueprintFrame className="py-20 max-[720px]:py-12 px-8 max-[720px]:px-4">
        <div className="grid grid-cols-[340px_minmax(0,1fr)] max-[980px]:grid-cols-1 gap-12 max-[980px]:gap-8 items-start">
          <FadeUp distance={10} className="min-[981px]:sticky min-[981px]:top-24">
            <SectionEyebrow label="FAQ" />
            <h2
              className={`${SERIF_FONT} text-[clamp(32px,3.6vw,42px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#0A0A0A]`}
            >
              Before you join the waitlist
            </h2>
            <p className="mt-3.5 text-[15.5px] text-[#52525B] leading-[1.6]">
              Everything you need to know about onboarding, official Meta APIs, and early access.
            </p>

            <div className="mt-6 p-4 rounded-[8px] bg-[#FAFAFA] border border-[#E5E5E5]">
              <p className="text-[13.5px] font-semibold text-[#0A0A0A]">
                Have a specific question?
              </p>
              <p className="text-[13px] text-[#52525B] mt-0.5">
                Reach our team directly and we will reply the same day.
              </p>
              <a
                href="mailto:hello@parsona.live"
                className="mt-3 inline-flex items-center gap-2 text-[13.5px] font-medium text-[#0A0A0A] hover:underline"
              >
                <Mail className="w-4 h-4" />
                <span>hello@parsona.live</span>
              </a>
            </div>
          </FadeUp>

          <FadeUp delay={0.06} distance={10}>
            <div className="border-t border-[#E5E5E5] divide-y divide-[#E5E5E5]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className={`w-full text-left cursor-pointer flex justify-between gap-4 items-center ${DISPLAY_FONT} text-[16.5px] font-semibold leading-[1.35] text-[#0A0A0A]`}
                    >
                      <span>{item.q}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.18, ease: EASE }}
                        aria-hidden="true"
                        className="shrink-0 w-7 h-7 rounded-[6px] border border-[#E5E5E5] bg-[#FAFAFA] grid place-items-center text-[#0A0A0A]"
                      >
                        <Plus className="w-4 h-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-[#52525B] text-[14.5px] leading-[1.65] pr-10 max-[720px]:pr-0">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </FadeUp>
        </div>
      </BlueprintFrame>
    </section>
  )
}
