import type * as React from 'react'

import { cn } from './cn'

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean
  variant?: 'default' | 'elevated' | 'outline' | 'accent' | 'dark'
}

export function Card({ className, interactive, variant = 'default', ...props }: CardProps) {
  const variants = {
    default: 'bg-surface border border-border shadow-card',
    elevated: 'bg-surface shadow-elevated',
    outline: 'bg-transparent border-2 border-border',
    accent: 'bg-surface2 border border-ink/10',
    dark: 'bg-ink text-white border-ink',
  }

  return (
    <div
      className={cn(
        'rounded-2xl',
        variants[variant],
        interactive && 'cursor-pointer card-interactive',
        className,
      )}
      {...props}
    />
  )
}

export function CardHeader(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pb-4', props.className)} {...props} />
}

export function CardTitle(props: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('font-display text-xl text-ink', props.className)}
      {...props}
    />
  )
}

export function CardDescription(props: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('mt-2 text-sm text-muted leading-relaxed', props.className)} {...props} />
  )
}

export function CardContent(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pt-0', props.className)} {...props} />
}

export function CardFooter(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('p-6 pt-4 border-t border-border bg-surface2/50 rounded-b-2xl', props.className)}
      {...props}
    />
  )
}
