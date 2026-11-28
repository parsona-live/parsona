'use client'

import React, { useEffect, useState } from 'react'
import { ArrowRight, GitBranch, MessageSquare, Play, Sparkles, Tag, Zap } from 'lucide-react'
import {
  BlueprintFrame,
  BTN_PRIMARY,
  BTN_SECONDARY,
  DISPLAY_FONT,
  MediaPlaceholder,
  MONO_FONT,
  SectionEyebrow,
  SERIF_FONT,
} from './shared'
import { FadeUp } from './motion'

interface FlowStep {
  id: number
  kind: 'TRIGGER' | 'ACTION' | 'AI' | 'CONDITION' | 'OUTCOME'
  badgeBg: string
  badgeText: string
  borderAccent: string
  title: string
  subtitle: string
  metric: string
  icon: React.ReactNode
  logTime: string
  logText: string
  logOk: boolean
}

const FLOW_STEPS: FlowStep[] = [
  {
    id: 0,
    kind: 'TRIGGER',
    badgeBg: '#ECFDF5',
    badgeText: '#166534',
    borderAccent: '#10B981',
    title: 'Comment has “PRICE”',
    subtitle: 'Instagram · any post',
    metric: '1,284 runs',
    icon: <Zap className="w-3.5 h-3.5 text-[#16A34A]" />,
    logTime: '19:41:02',
    logText: 'Comment matched keyword “PRICE” on reel #14',
    logOk: true,
  },
  {
    id: 1,
    kind: 'ACTION',
    badgeBg: '#EFF6FF',
    badgeText: '#1E40AF',
    borderAccent: '#2563EB',
    title: 'Send pricing card',
    subtitle: 'DM · sent in 1.2s',
    metric: '1,241 sent',
    icon: <MessageSquare className="w-3.5 h-3.5 text-[#2563EB]" />,
    logTime: '19:41:03',
    logText: 'Sent interactive pricing card DM to @rohit.k',
    logOk: true,
  },
  {
    id: 2,
    kind: 'AI',
    badgeBg: '#F5F3FF',
    badgeText: '#5B21B6',
    borderAccent: '#7C3AED',
    title: 'Ask for budget',
    subtitle: 'AI parses “around 15k”',
    metric: '1,102 parsed',
    icon: <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />,
    logTime: '19:41:44',
    logText: 'Customer replied “around 15k” · AI extracted ₹15,000',
    logOk: true,
  },
  {
    id: 3,
    kind: 'CONDITION',
    badgeBg: '#FFFBEB',
    badgeText: '#92400E',
    borderAccent: '#F59E0B',
    title: 'Budget > ₹10,000?',
    subtitle: 'Branch: YES / NO',
    metric: '964 matched',
    icon: <GitBranch className="w-3.5 h-3.5 text-[#D97706]" />,
    logTime: '19:41:45',
    logText: 'Condition evaluated TRUE (₹15,000 > ₹10,000)',
    logOk: true,
  },
  {
    id: 4,
    kind: 'OUTCOME',
    badgeBg: '#0A0A0A',
    badgeText: '#FFFFFF',
    borderAccent: '#0A0A0A',
    title: 'Tag as Hot lead',
    subtitle: 'Assign to Rohan · Alert',
    metric: '612 qualified',
    icon: <Tag className="w-3.5 h-3.5 text-[#0A0A0A]" />,
    logTime: '19:41:46',
    logText: 'Tagged “Hot lead”, assigned to Rohan on WhatsApp',
    logOk: true,
  },
]

const FLOW_TRIGGERS = [
  'Comment keyword',
  'Story reply',
  'New follower',
  'Order placed',
  'Cart abandoned',
  'Tag added',
  'Schedule',
]

const FLOW_ACTIONS = ['Send DM', 'Send template', 'Ask AI', 'Tag', 'Assign', 'Wait', 'Webhook']

const INTEGRATIONS = [
  { name: 'WhatsApp API', dot: '#16A34A' },
  { name: 'Instagram', dot: '#E11D48' },
  { name: 'Messenger', dot: '#2563EB' },
  { name: 'Voice AI', dot: '#7C3AED' },
  { name: 'Shopify', dot: '#10B981' },
  { name: 'Razorpay', dot: '#2563EB' },
  { name: 'Google Sheets', dot: '#16A34A' },
  { name: 'Calendar', dot: '#F59E0B' },
  { name: 'Webhooks', dot: '#0A0A0A' },
  { name: 'Zapier', dot: '#EA580C' },
  { name: 'HubSpot', dot: '#F97316' },
  { name: 'REST API', dot: '#6366F1' },
]

export function AutomationSection() {
  const [activeStep, setActiveStep] = useState<number>(2)
  const [simulating, setSimulating] = useState(false)

  useEffect(() => {
    if (!simulating) return
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= FLOW_STEPS.length - 1) {
          setSimulating(false)
          return prev
        }
        return prev + 1
      })
    }, 650)
    return () => window.clearInterval(timer)
  }, [simulating])

  const startSimulation = () => {
    setActiveStep(0)
    setSimulating(true)
  }

  return (
    <section id="automation">
      <BlueprintFrame className="py-20 max-[720px]:py-12 px-8 max-[720px]:px-4">
        <FadeUp distance={10}>
          <div className="max-w-[680px]">
            <SectionEyebrow label="Inbox + AI + Workflows" />
            <h2
              className={`${SERIF_FONT} text-[clamp(34px,4vw,50px)] font-normal tracking-[-0.025em] leading-[1.06] text-[#0A0A0A] text-balance`}
            >
              Together, they convert every conversation
            </h2>
            <p className="mt-4 text-[16.5px] text-[#52525B] max-w-[540px] leading-[1.6]">
              Build plain-language automations that connect Instagram comments, WhatsApp templates,
              AI parsing, and teammate assignments — with every run logged.
            </p>
            <div className="flex items-center gap-2.5 flex-wrap mt-6">
              <a href="#waitlist" className={BTN_PRIMARY}>
                Join waitlist
              </a>
              <a href="#inbox-demo" className={BTN_SECONDARY}>
                View demo
              </a>
            </div>
          </div>
        </FadeUp>

        {/* 3-Card Media Placeholder Row */}
        <div className="grid grid-cols-3 max-[980px]:grid-cols-1 gap-5 mt-12">
          {[
            {
              title: 'Work together, seamlessly',
              desc: 'AI handles routine questions and hands off complex leads to the right sales rep with full context.',
              slot: 'Screenshot Slot · Handoff',
            },
            {
              title: 'Self-improving workflows',
              desc: 'Inspect every run log, spot drop-offs, and refine prompts or conditions in seconds.',
              slot: 'Screenshot Slot · Run Analytics',
            },
            {
              title: 'Centralized Knowledge Hub',
              desc: 'Sync your product catalogue, pricing PDFs, and FAQs so AI answers stay accurate.',
              slot: 'Screenshot Slot · Knowledge Base',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="border border-[#E5E5E5] rounded-[10px] p-4 bg-[#FAFAFA] flex flex-col"
            >
              <MediaPlaceholder
                type="image"
                label={item.slot}
                hint="4:3 UI screenshot"
                aspectClass="aspect-[4/3]"
                className="mb-4"
              />
              <h3 className={`${DISPLAY_FONT} text-[16px] font-semibold text-[#0A0A0A]`}>
                {item.title}
              </h3>
              <p className="text-[14px] text-[#52525B] mt-1.5 leading-[1.55]">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Responsive Flow Canvas */}
        <FadeUp delay={0.08} distance={14}>
          <div className="mt-10 bg-white [background-image:radial-gradient(#E5E5E5_1px,transparent_1px)] [background-size:16px_16px] border border-[#E5E5E5] rounded-[10px] overflow-hidden shadow-[var(--shadow-card)]">
            <div className="flex justify-between items-center gap-4 flex-wrap px-6 py-4 bg-white border-b border-[#E5E5E5]">
              <div>
                <div className="flex items-center gap-2.5">
                  <b className={`${DISPLAY_FONT} text-[17px] font-semibold text-[#0A0A0A]`}>
                    Comment to qualified lead
                  </b>
                  <span
                    className={`inline-flex items-center gap-1.5 ${MONO_FONT} font-medium text-[10.5px] px-2 py-0.5 rounded-[4px] bg-[#ECFDF5] text-[#166534] border border-[#BBF7D0]`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                    Live
                  </span>
                </div>
                <small className={`${MONO_FONT} text-[11.5px] text-[#71717A] block mt-0.5`}>
                  Click any step below or run a live simulation
                </small>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <span
                  className={`${MONO_FONT} font-medium text-[11px] px-2.5 py-1 rounded-[4px] border border-[#E5E5E5] bg-[#FAFAFA] text-[#52525B]`}
                >
                  1,284 runs this week
                </span>
                <button
                  type="button"
                  onClick={startSimulation}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[6px] bg-[#0A0A0A] hover:bg-[#262626] text-white text-[12px] font-medium cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>{simulating ? 'Simulating…' : 'Simulate run'}</span>
                </button>
              </div>
            </div>

            {/* Responsive Interactive Node Pipeline */}
            <div className="p-6 max-[720px]:p-4">
              <div className="grid grid-cols-5 max-[1060px]:grid-cols-2 max-[600px]:grid-cols-1 gap-3 items-stretch">
                {FLOW_STEPS.map((step, idx) => {
                  const isActive = activeStep === idx
                  return (
                    <div key={step.id} className="relative flex items-stretch">
                      <button
                        type="button"
                        onClick={() => {
                          setSimulating(false)
                          setActiveStep(idx)
                        }}
                        className={`w-full text-left rounded-[8px] border bg-white p-3.5 transition-all cursor-pointer flex flex-col justify-between ${
                          isActive
                            ? 'ring-2 ring-[#0A0A0A]/15 shadow-[var(--shadow-dropdown)] -translate-y-0.5'
                            : 'border-[#E5E5E5] hover:border-[#A1A1AA]'
                        }`}
                        style={{
                          borderColor: isActive ? step.borderAccent : undefined,
                        }}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span
                              className={`${MONO_FONT} text-[9.5px] font-semibold tracking-[0.06em] px-2 py-0.5 rounded-[4px]`}
                              style={{ backgroundColor: step.badgeBg, color: step.badgeText }}
                            >
                              {step.kind}
                            </span>
                            {step.icon}
                          </div>
                          <div
                            className={`${DISPLAY_FONT} text-[14px] font-semibold text-[#0A0A0A] leading-[1.25]`}
                          >
                            {step.title}
                          </div>
                          <div className="text-[12px] text-[#71717A] mt-1">{step.subtitle}</div>
                        </div>

                        <div
                          className={`mt-3 pt-2 border-t border-[#F4F4F5] flex items-center justify-between ${MONO_FONT} text-[10.5px] text-[#52525B]`}
                        >
                          <span>{step.metric}</span>
                          {idx === 3 && (
                            <span className="text-[#166534] bg-[#ECFDF5] px-1.5 py-0.5 rounded text-[9.5px]">
                              YES →
                            </span>
                          )}
                        </div>
                      </button>

                      {idx < FLOW_STEPS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden min-[1061px]:flex items-center justify-center -mr-2.5 ml-0.5 z-10 text-[#A1A1AA]"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Interactive Run Log + Triggers/Actions */}
          <div className="grid grid-cols-[1.1fr_1fr] max-[1100px]:grid-cols-1 gap-5 mt-5 items-start">
            <div
              className={`bg-[#FAFAFA] border border-[#E5E5E5] rounded-[10px] p-5 ${MONO_FONT} text-[12px] leading-[1.8] text-[#3F3F46]`}
            >
              <div className="font-medium text-[11px] tracking-[0.08em] uppercase text-[#71717A] mb-3 flex justify-between gap-3">
                <span>Live Run Log</span>
                <span>Synced with selected step</span>
              </div>
              <div className="space-y-1.5">
                {FLOW_STEPS.map((step, idx) => {
                  const selected = activeStep === idx
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => {
                        setSimulating(false)
                        setActiveStep(idx)
                      }}
                      className={`w-full text-left grid grid-cols-[68px_1fr_auto] gap-2.5 items-center px-2.5 py-1.5 rounded-[6px] transition-colors cursor-pointer ${
                        selected
                          ? 'bg-white border border-[#E5E5E5] text-[#0A0A0A] font-medium shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
                          : 'hover:bg-white/60 text-[#52525B]'
                      }`}
                    >
                      <time className="text-[#71717A]">{step.logTime}</time>
                      <span className="truncate">{step.logText}</span>
                      {step.logOk && (
                        <span className="text-[#166534] bg-[#ECFDF5] rounded px-1.5 py-0.5 text-[10px]">
                          ok
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="bg-white border border-[#E5E5E5] rounded-[10px] p-5">
              <h4
                className={`${MONO_FONT} font-medium text-[11px] tracking-[0.08em] uppercase text-[#71717A] mb-3`}
              >
                Start a flow from
              </h4>
              <div className="flex gap-1.5 flex-wrap">
                {FLOW_TRIGGERS.map((chip) => (
                  <span
                    key={chip}
                    className={`${MONO_FONT} font-medium text-[11.5px] px-2.5 py-1 rounded-[4px] bg-[#FAFAFA] border border-[#E5E5E5] text-[#0A0A0A]`}
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <h4
                className={`${MONO_FONT} font-medium text-[11px] tracking-[0.08em] uppercase text-[#71717A] mt-5 mb-3`}
              >
                Then do
              </h4>
              <div className="flex gap-1.5 flex-wrap">
                {FLOW_ACTIONS.map((chip) => (
                  <span
                    key={chip}
                    className={`${MONO_FONT} font-medium text-[11.5px] px-2.5 py-1 rounded-[4px] bg-[#FAFAFA] border border-[#E5E5E5] text-[#0A0A0A]`}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>
      </BlueprintFrame>

      {/* Integrations Band */}
      <BlueprintFrame className="py-20 max-[720px]:py-12 px-8 max-[720px]:px-4 bg-[#FAFAFA]">
        <div className="grid grid-cols-[1fr_1.1fr] max-[980px]:grid-cols-1 gap-12 items-center">
          <div>
            <SectionEyebrow label="Integrations" />
            <h2
              className={`${SERIF_FONT} text-[clamp(32px,3.8vw,46px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#0A0A0A]`}
            >
              Works with the tools you already use
            </h2>
            <p className="mt-4 text-[16px] text-[#52525B] leading-[1.6] max-w-[460px]">
              Connect Parsona to your store, payments, calendar, and spreadsheets so every customer
              update and order status lives right inside the conversation.
            </p>
            <div className="flex items-center gap-2.5 flex-wrap mt-6">
              <a href="#waitlist" className={BTN_PRIMARY}>
                Join waitlist
              </a>
              <a href="#inbox-demo" className={BTN_SECONDARY}>
                View demo
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 max-[520px]:grid-cols-2 border-t border-l border-[#E5E5E5] bg-white">
            {INTEGRATIONS.map((tool) => (
              <div
                key={tool.name}
                className="border-r border-b border-[#E5E5E5] py-5 px-4 flex items-center justify-center gap-2 text-center text-[13.5px] font-medium text-[#0A0A0A] hover:bg-[#FAFAFA] transition-colors"
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: tool.dot }}
                  aria-hidden="true"
                />
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </BlueprintFrame>
    </section>
  )
}
