import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { getPunkSongs } from '@/data/demo.punk-songs'

import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'

export const Route = createFileRoute('/demo/start/ssr/spa-mode')({
  ssr: false,
  component: RouteComponent,
})

function RouteComponent() {
  const [punkSongs, setPunkSongs] = useState<
    Awaited<ReturnType<typeof getPunkSongs>>
  >([])

  useEffect(() => {
    getPunkSongs().then(setPunkSongs)
  }, [])

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-ink">SPA mode</h1>
          <p className="mt-1 text-sm text-muted">Client-only fetch + render.</p>
        </div>
        <Badge tone="neutral" className="font-mono text-[11px] uppercase tracking-wider">
          ssr: false
        </Badge>
      </div>

      <Card className="p-4">
        <ul className="divide-y divide-border">
          {punkSongs.map((song) => (
            <li key={song.id} className="flex items-start justify-between gap-4 py-3">
              <div>
                <div className="font-semibold text-ink">{song.name}</div>
                <div className="text-sm text-muted">{song.artist}</div>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
