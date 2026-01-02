import type * as React from 'react'

import { cn } from './cn'

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>

export function Input({ className, type = 'text', ...props }: InputProps) {
  return (
    <input
      type={type}
      className={cn(
        'w-full rounded-xl border border-border bg-surface px-4 py-3 text-ink',
        'placeholder:text-muted2',
        'shadow-sm transition-all duration-200',
        'hover:border-border2',
        'focus-visible:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20',
        'disabled:opacity-50 disabled:pointer-events-none disabled:bg-surface2',
        className,
      )}
      {...props}
    />
  )
}

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        'w-full rounded-xl border border-border bg-surface px-4 py-3 text-ink min-h-[120px] resize-y',
        'placeholder:text-muted2',
        'shadow-sm transition-all duration-200',
        'hover:border-border2',
        'focus-visible:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20',
        'disabled:opacity-50 disabled:pointer-events-none disabled:bg-surface2',
        className,
      )}
      {...props}
    />
  )
}
