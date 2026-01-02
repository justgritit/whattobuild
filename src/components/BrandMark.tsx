import type * as React from 'react'

import { cn } from './ui/cn'

export type BrandMarkSize = 'sm' | 'md' | 'lg' | 'xl'

const sizes = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl md:text-5xl',
  xl: 'text-5xl md:text-6xl',
}

export function BrandMark({
  size = 'md',
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { size?: BrandMarkSize }) {
  return (
    <span
      className={cn(
        'font-display tracking-tight text-ink select-none',
        sizes[size],
        className,
      )}
      {...props}
    >
      WhatToBuild
    </span>
  )
}
