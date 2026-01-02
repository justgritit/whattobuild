import { useEffect, useState } from 'react'

import { createFileRoute } from '@tanstack/react-router'

import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'

function getNames() {
  return fetch('/demo/api/names').then((res) => res.json() as Promise<string[]>)
}

export const Route = createFileRoute('/demo/start/api-request')({
  component: Home,
})

function Home() {
  const [names, setNames] = useState<Array<string>>([])

  useEffect(() => {
    getNames().then(setNames)
  }, [])

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-ink">API request</h1>
          <p className="mt-1 text-sm text-muted">Fetches `/demo/api/names` on mount.</p>
        </div>
        <Badge tone="neutral" className="font-mono text-[11px] uppercase tracking-wider">
          client fetch
        </Badge>
      </div>

      <Card className="p-6">
        <ul className="space-y-2">
          {names.map((name) => (
            <li key={name} className="rounded-xl border border-border bg-surface2 p-3">
              <span className="text-sm font-semibold text-ink">{name}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
