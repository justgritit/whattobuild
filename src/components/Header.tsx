import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

import { BrandMark } from './BrandMark'
import { cn } from './ui/cn'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 transition-opacity hover:opacity-80"
        >
          <BrandMark size="sm" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/search">Search</NavLink>
          <NavLink to="/wizard">Wizard</NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-muted hover:text-ink hover:bg-surface2 transition-colors md:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        id="mobile-nav"
        className={cn(
          'md:hidden overflow-hidden border-t border-border bg-surface',
          isOpen ? 'block' : 'hidden',
        )}
      >
        <div className="flex flex-col gap-1 px-4 py-3">
          <MobileNavLink to="/" onClick={() => setIsOpen(false)}>
            Home
          </MobileNavLink>
          <MobileNavLink to="/search" onClick={() => setIsOpen(false)}>
            Search Ideas
          </MobileNavLink>
          <MobileNavLink to="/wizard" onClick={() => setIsOpen(false)}>
            Build Wizard
          </MobileNavLink>
        </div>
      </div>
    </header>
  )
}

function NavLink({
  to,
  children,
}: {
  to: string
  children: React.ReactNode
}) {
  return (
    <Link
      to={to}
      className="px-4 py-2 text-sm font-medium text-muted rounded-lg transition-colors hover:text-ink hover:bg-surface2"
      activeProps={{
        className:
          'px-4 py-2 text-sm font-medium text-ink bg-surface2 rounded-lg',
      }}
    >
      {children}
    </Link>
  )
}

function MobileNavLink({
  to,
  onClick,
  children,
}: {
  to: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="px-4 py-3 text-base font-medium text-muted rounded-xl transition-colors hover:text-ink hover:bg-surface2"
      activeProps={{
        className:
          'px-4 py-3 text-base font-medium text-ink bg-surface2 rounded-xl',
      }}
    >
      {children}
    </Link>
  )
}
