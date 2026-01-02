import type * as React from 'react'

import { cn } from './cn'

export type BadgeTone =
  | 'neutral'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'

const TONE: Record<BadgeTone, string> = {
  neutral: 'bg-surface2 text-muted border-border',
  accent: 'bg-ink text-white border-ink',
  success: 'bg-surface2 text-ink border-border',
  warning: 'bg-surface2 text-ink border-border',
  danger: 'bg-surface2 text-ink border-border',
}

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone
  icon?: React.ReactNode
}

export function Badge({
  tone = 'neutral',
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium leading-none transition-colors',
        TONE[tone],
        className,
      )}
      {...props}
    >
      {icon ? <span className="inline-flex items-center">{icon}</span> : null}
      {children}
    </span>
  )
}
