import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

import { Badge } from '@/components/ui/Badge'
import { buttonClassName } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export const Route = createFileRoute('/demo/start/ssr/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <h1 className="text-3xl font-black tracking-tight text-ink">SSR demos</h1>
        <Badge tone="brand" className="font-mono text-[11px] uppercase tracking-wider">
          TanStack Start
        </Badge>
      </div>

      <Card className="p-6">
        <p className="text-sm text-muted">
          Same demo functionality, restyled to match the new app theme.
        </p>

        <div className="mt-6 grid gap-3">
          <Link
            to="/demo/start/ssr/spa-mode"
            className={buttonClassName({
              variant: 'secondary',
              size: 'lg',
              className: 'justify-between',
            })}
          >
            SPA mode <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            to="/demo/start/ssr/full-ssr"
            className={buttonClassName({
              variant: 'secondary',
              size: 'lg',
              className: 'justify-between',
            })}
          >
            Full SSR <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            to="/demo/start/ssr/data-only"
            className={buttonClassName({
              variant: 'secondary',
              size: 'lg',
              className: 'justify-between',
            })}
          >
            Data-only SSR <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </Card>
    </div>
  )
}
