import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import Header from '../components/Header'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'WhatToBuild — Find Your Next Project',
      },
      {
        name: 'description',
        content: 'AI-powered idea generator for builders. Find startup ideas, validate problems, and plan your MVP.',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
    ],
  }),

  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-dvh bg-bg text-ink antialiased">
        {/* Subtle grain overlay */}
        <div className="grain" />

        <div className="min-h-dvh flex flex-col">
          <Header />
          <main className="flex-1">
            <div className="mx-auto w-full max-w-5xl px-6 py-12 md:py-16">
              {children}
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-ink text-white py-12 mt-auto">
            <div className="mx-auto max-w-5xl px-6">
              {/* Top Row */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-12">
                {/* Left: Navigation */}
                <nav className="flex items-center gap-8">
                  <a href="/" className="text-sm text-white/70 hover:text-white transition-colors">
                    Home
                  </a>
                  <a href="/search" className="text-sm text-white/70 hover:text-white transition-colors">
                    Search
                  </a>
                  <a href="/wizard" className="text-sm text-white/70 hover:text-white transition-colors">
                    Wizard
                  </a>
                </nav>

                {/* Right: Grit Definition + Built By */}
                <a
                  href="https://justgritit.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-6 hover:opacity-90 transition-opacity"
                >
                  <div className="text-right">
                    <div className="flex items-baseline gap-2 justify-end">
                      <span className="font-display text-lg text-white">grit</span>
                      <span className="text-sm text-white/50 font-mono">/ɡrit/</span>
                    </div>
                    <p className="text-sm text-white/50 italic">
                      n. courage and resolve; strength of character
                    </p>
                  </div>
                  <div className="h-8 w-px bg-white/20" />
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-white/70">Built by</span>
                    <span className="font-medium text-white">JustGritIt</span>
                    <svg
                      className="w-4 h-4 text-white/70 group-hover:translate-x-0.5 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </a>
              </div>

              {/* Bottom Row */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-8 border-t border-white/10">
                <p className="text-sm text-white/40">
                  © {new Date().getFullYear()} WhatToBuild. All rights reserved.
                </p>
                <p className="text-sm text-white/40">
                  Show up. Do the work. Ship it.{' '}
                  <span className="text-white font-medium">Repeat.</span>
                </p>
              </div>
            </div>
          </footer>
        </div>

        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
