import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'
import { Clock, Layers, Loader2, Search, Sparkles } from 'lucide-react'
import { searchBuildIdeas, type BuildIdea } from '../server/ideas.server'

import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { cn } from '../components/ui/cn'

type SearchParams = {
  q?: string
}

export const Route = createFileRoute('/search')({
  component: SearchPage,
  validateSearch: (search: Record<string, unknown>): SearchParams => {
    return {
      q: (search.q as string) || undefined,
    }
  },
})

function SearchPage() {
  const navigate = useNavigate({ from: Route.fullPath })
  const { q } = Route.useSearch()

  const [query, setQuery] = useState(q || '')
  const [results, setResults] = useState<BuildIdea[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const lastFetchedQueryRef = useRef<string | null>(null)

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return

    navigate({ search: { q: searchQuery }, replace: true })

    setIsLoading(true)
    setError(null)
    setResults([])

    try {
      const data = await searchBuildIdeas({ data: { query: searchQuery } })
      setResults(data)
      lastFetchedQueryRef.current = searchQuery
    } catch (err) {
      console.error(err)
      setError('Failed to fetch ideas. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (q && q !== lastFetchedQueryRef.current) {
      setQuery(q)
      handleSearch(q)
    }
  }, [q])

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch(query)
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-12 animate-fade-in">
        <Badge tone="accent" icon={<Sparkles className="h-3 w-3" />}>
          Search
        </Badge>
        <h1 className="mt-4 font-display text-4xl md:text-5xl text-ink">
          Find your next build
        </h1>
        <p className="mt-4 text-lg text-muted max-w-lg">
          Describe a domain, audience, or problem space.
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={onSubmit} className="animate-fade-in delay-100">
        <Card className="p-2">
          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. workflow automation for accountants"
                className={cn(
                  'w-full pl-12 pr-4 py-4 text-lg bg-transparent text-ink',
                  'placeholder:text-muted2 border-0',
                  'focus:outline-none focus:ring-0',
                )}
              />
            </div>
            <Button type="submit" size="lg" disabled={isLoading || !query.trim()}>
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                'Search'
              )}
            </Button>
          </div>
        </Card>
      </form>

      {/* Error */}
      {error && (
        <Card className="mt-6 p-4 border-ink/10 bg-surface animate-fade-in">
          <p className="text-ink text-sm">{error}</p>
        </Card>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="mt-20 text-center animate-fade-in">
          <Loader2 className="h-8 w-8 text-ink animate-spin mx-auto mb-4" />
          <p className="text-muted">Generating ideas...</p>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="mt-12 animate-fade-in">
          <p className="text-sm text-muted mb-6">
            {results.length} ideas for "{q}"
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {results.map((idea, idx) => (
              <IdeaCard key={idx} idea={idea} index={idx} />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && results.length === 0 && !q && (
        <div className="mt-20 text-center animate-fade-in delay-200">
          <p className="text-muted mb-6">Try one of these:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              'devtools for postgres',
              'habit tracker for ADHD',
              'fintech for freelancers',
              'AI for legal research',
            ].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => {
                  setQuery(suggestion)
                  handleSearch(suggestion)
                }}
                className="px-4 py-2 text-sm text-muted bg-surface border border-border rounded-full hover:bg-ink hover:text-white hover:border-ink transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function IdeaCard({ idea, index }: { idea: BuildIdea; index: number }) {
  return (
    <Card
      className="p-6 animate-fade-in-up"
      style={{ animationDelay: `${index * 75}ms` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <h3 className="font-display text-xl text-ink leading-tight">
          {idea.title}
        </h3>
        <Badge tone="neutral" className="shrink-0">
          {idea.difficulty}
        </Badge>
      </div>

      {/* One-liner */}
      <p className="text-muted leading-relaxed mb-6">
        {idea.oneLiner}
      </p>

      {/* Meta */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Badge tone="neutral" icon={<Clock className="h-3 w-3" />}>
          {idea.timeToMvp}
        </Badge>
      </div>

      {/* MVP Steps */}
      <div className="mb-6">
        <h4 className="text-xs font-medium uppercase tracking-wider text-muted2 mb-3">
          MVP Steps
        </h4>
        <ol className="space-y-2">
          {idea.mvpSteps.map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted">
              <span className="step-number w-6 h-6 text-xs shrink-0">
                {i + 1}
              </span>
              <span className="leading-relaxed pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Tech Stack */}
      <div>
        <h4 className="text-xs font-medium uppercase tracking-wider text-muted2 mb-3 flex items-center gap-2">
          <Layers className="h-3.5 w-3.5" />
          Stack
        </h4>
        <div className="flex flex-wrap gap-2">
          {idea.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium text-muted bg-surface2 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Card>
  )
}
