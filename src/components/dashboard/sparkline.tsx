'use client'

import { useId } from 'react'
import { Area, AreaChart, ResponsiveContainer, YAxis } from 'recharts'

export function Sparkline({
  values,
  color = 'var(--status-good)',
}: {
  values: (number | null)[]
  color?: string
}) {
  const gradientId = useId().replace(/:/g, '')
  const data = values.map((v, i) => ({ i, v }))
  const hasData = values.some((v) => v != null && v > 0)
  return (
    <div className="h-10 w-full pt-1" aria-hidden>
      {hasData ? (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 2, bottom: 0, left: 2 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.28} />
                <stop offset="100%" stopColor={color} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <YAxis hide domain={['dataMin', 'dataMax']} />
            <Area
              type="monotone"
              dataKey="v"
              stroke={color}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              fillOpacity={1}
              connectNulls
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <div className="mt-6 h-px w-full bg-border" />
      )}
    </div>
  )
}
