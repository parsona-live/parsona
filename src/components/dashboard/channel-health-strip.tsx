'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ChannelIcon } from '@/components/channels/channel-badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import type { MessagingLimit, PhoneHealth, QualityRating } from '@/lib/whatsapp/phone-health'
import type { MetaChannelConnection } from '@/types'

const DOT_CLASS = {
  GREEN: 'bg-emerald-500',
  YELLOW: 'bg-amber-500',
  RED: 'bg-rose-500',
  UNKNOWN: 'bg-muted-foreground/50',
} as const

function formatQuality(q: QualityRating | undefined) {
  if (!q || q === 'UNKNOWN') return 'Unknown'
  return q.charAt(0) + q.slice(1).toLowerCase()
}

function formatLimit(limit: MessagingLimit | null | undefined) {
  if (!limit) return '—'
  if (limit.kind === 'unlimited') return 'Unlimited'
  return `${limit.perDay.toLocaleString()}/day`
}

export function ChannelHealthStrip() {
  const [waHealth, setWaHealth] = useState<PhoneHealth | null>(null)
  const [metaChannels, setMetaChannels] = useState<MetaChannelConnection[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    Promise.allSettled([
      fetch('/api/whatsapp/health').then((r) => (r.ok ? r.json() : null)),
      fetch('/api/channels/meta').then((r) => (r.ok ? r.json() : null)),
    ]).then(([waRes, metaRes]) => {
      if (cancelled) return
      if (waRes.status === 'fulfilled' && waRes.value) {
        setWaHealth(waRes.value as PhoneHealth)
      }
      if (metaRes.status === 'fulfilled' && metaRes.value?.channels) {
        setMetaChannels(metaRes.value.channels as MetaChannelConnection[])
      }
      setLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [])

  const igConn = metaChannels.find((c) => c.channel === 'instagram' && c.status === 'connected')
  const fbConn = metaChannels.find((c) => c.channel === 'facebook' && c.status === 'connected')

  const waDot =
    waHealth?.state === 'connected'
      ? DOT_CLASS[waHealth.quality] ?? DOT_CLASS.GREEN
      : waHealth?.state === 'disconnected'
        ? DOT_CLASS.RED
        : DOT_CLASS.UNKNOWN

  const igDot = igConn ? DOT_CLASS.GREEN : DOT_CLASS.UNKNOWN
  const fbDot = fbConn ? DOT_CLASS.GREEN : DOT_CLASS.UNKNOWN

  return (
    <TooltipProvider delay={120}>
      <div className="inline-flex h-8 items-center divide-x divide-border rounded-full border border-border bg-card px-0.5 shadow-2xs">
        {/* WhatsApp */}
        <Tooltip>
          <TooltipTrigger
            render={
              <Link
                href="/settings?tab=whatsapp"
                className="inline-flex h-6.5 items-center gap-1.5 rounded-l-full px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/60 focus-visible:outline-none"
              />
            }
          >
            <ChannelIcon channel="whatsapp" className="size-3.5 text-emerald-500" />
            <span>WhatsApp</span>
            <span className={cn('size-1.5 shrink-0 rounded-full', waDot)} aria-hidden />
          </TooltipTrigger>
          <TooltipContent
            side="bottom"
            sideOffset={8}
            className="w-60 flex-col items-stretch gap-2 rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-border pb-1.5">
              <span className="font-semibold text-foreground">WhatsApp Cloud API</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium">
                <span className={cn('size-1.5 rounded-full', waDot)} />
                {loading ? 'Checking' : waHealth?.state === 'connected' ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <dl className="space-y-1 text-[11px]">
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Number</dt>
                <dd className="font-medium text-foreground tabular-nums">
                  {waHealth?.displayPhoneNumber || 'Not connected'}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Quality</dt>
                <dd className="font-medium text-foreground">{formatQuality(waHealth?.quality)}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Tier limit</dt>
                <dd className="font-medium text-foreground tabular-nums">{formatLimit(waHealth?.limit)}</dd>
              </div>
            </dl>
          </TooltipContent>
        </Tooltip>

        {/* Instagram */}
        <Tooltip>
          <TooltipTrigger
            render={
              <Link
                href="/settings?tab=channels"
                className="inline-flex h-6.5 items-center gap-1.5 px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/60 focus-visible:outline-none"
              />
            }
          >
            <ChannelIcon channel="instagram" className="size-3.5 text-pink-500" />
            <span>Instagram</span>
            <span className={cn('size-1.5 shrink-0 rounded-full', igDot)} aria-hidden />
          </TooltipTrigger>
          <TooltipContent
            side="bottom"
            sideOffset={8}
            className="w-60 flex-col items-stretch gap-2 rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-border pb-1.5">
              <span className="font-semibold text-foreground">Instagram Direct</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium">
                <span className={cn('size-1.5 rounded-full', igDot)} />
                {loading ? 'Checking' : igConn ? 'Connected' : 'Not connected'}
              </span>
            </div>
            <dl className="space-y-1 text-[11px]">
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Handle</dt>
                <dd className="truncate font-medium text-foreground">
                  {igConn?.instagram_username ? `@${igConn.instagram_username}` : '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Page</dt>
                <dd className="truncate font-medium text-foreground">{igConn?.page_name || '—'}</dd>
              </div>
            </dl>
          </TooltipContent>
        </Tooltip>

        {/* Messenger */}
        <Tooltip>
          <TooltipTrigger
            render={
              <Link
                href="/settings?tab=channels"
                className="inline-flex h-6.5 items-center gap-1.5 rounded-r-full px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/60 focus-visible:outline-none"
              />
            }
          >
            <ChannelIcon channel="facebook" className="size-3.5 text-blue-500" />
            <span>Messenger</span>
            <span className={cn('size-1.5 shrink-0 rounded-full', fbDot)} aria-hidden />
          </TooltipTrigger>
          <TooltipContent
            side="bottom"
            sideOffset={8}
            className="w-60 flex-col items-stretch gap-2 rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-border pb-1.5">
              <span className="font-semibold text-foreground">Facebook Messenger</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium">
                <span className={cn('size-1.5 rounded-full', fbDot)} />
                {loading ? 'Checking' : fbConn ? 'Connected' : 'Not connected'}
              </span>
            </div>
            <dl className="space-y-1 text-[11px]">
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Page</dt>
                <dd className="truncate font-medium text-foreground">{fbConn?.page_name || '—'}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Page ID</dt>
                <dd className="truncate font-mono text-[10px] text-muted-foreground">
                  {fbConn?.page_id || '—'}
                </dd>
              </div>
            </dl>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}
