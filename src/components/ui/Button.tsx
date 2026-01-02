import type * as React from 'react'

import { cn } from './cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

const BASE =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 select-none cursor-pointer ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ' +
  'disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed ' +
  'active:scale-[0.98]'

const VARIANT: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white rounded-full shadow-sm ' +
    'hover:bg-accent2 hover:shadow-md ' +
    'active:bg-accent',
  secondary:
    'bg-surface text-ink rounded-full border border-border shadow-card ' +
    'hover:border-border2 hover:shadow-card-hover hover:bg-surface2 ' +
    'active:bg-surface',
  ghost:
    'bg-transparent text-muted rounded-lg ' +
    'hover:bg-surface2 hover:text-ink ' +
    'active:bg-surface3',
  outline:
    'bg-transparent text-accent rounded-full border-2 border-accent ' +
    'hover:bg-accent hover:text-white ' +
    'active:bg-accent2',
  danger:
    'bg-danger text-white rounded-full shadow-sm ' +
    'hover:bg-red-700 hover:shadow-md ' +
    'active:bg-danger',
}

const SIZE: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-base',
}

export function buttonClassName(opts?: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}) {
  const variant = opts?.variant ?? 'primary'
  const size = opts?.size ?? 'md'

  return cn(BASE, VARIANT[variant], SIZE[size], opts?.className)
}

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, className })}
      {...props}
    />
  )
}
