import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Check, Compass, Map, MessageSquare, Sparkles, X } from 'lucide-react'

import { BrandMark } from '../components/BrandMark'
import { Badge } from '../components/ui/Badge'
import { buttonClassName } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  return (
    <div className="flex flex-col gap-24">
      {/* Hero Section */}
      <section className="pt-8 md:pt-16">
        <div className="animate-fade-in">
          <Badge tone="accent" icon={<Sparkles className="h-3 w-3" />}>
            AI-Powered
          </Badge>
        </div>

        <h1 className="mt-6 animate-fade-in delay-100">
          <BrandMark size="xl" />
        </h1>

        <p className="mt-6 max-w-lg text-xl leading-relaxed text-muted animate-fade-in delay-200">
          Stop staring at a blank canvas. Generate startup ideas in seconds,
          or go deep with our problem-first discovery wizard.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row animate-fade-in delay-300">
          <Link
            to="/search"
            className={buttonClassName({ variant: 'primary', size: 'lg' })}
          >
            Quick Search
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            to="/wizard"
            className={buttonClassName({ variant: 'secondary', size: 'lg' })}
          >
            Build Wizard
          </Link>
        </div>

        <p className="mt-10 text-sm text-muted2 animate-fade-in delay-400">
          Try: "productivity tools for remote teams" or "fintech for freelancers"
        </p>
      </section>

      {/* Divider */}
      <div className="divider-ornament">
        <span className="text-muted2">·</span>
      </div>

      {/* Features */}
      <section>
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-3xl md:text-4xl text-ink">
            Two paths to your next idea
          </h2>
          <p className="mt-4 text-muted max-w-md mx-auto">
            Quick inspiration or structured discovery. You choose.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Link to="/search" className="group animate-fade-in delay-100">
            <Card interactive className="h-full p-8">
              <div className="flex items-start justify-between">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface2">
                  <Compass className="h-6 w-6 text-ink" />
                </div>
                <ArrowRight className="h-5 w-5 text-muted2 group-hover:text-ink group-hover:translate-x-1 transition-all" />
              </div>

              <h3 className="mt-8 font-display text-2xl text-ink">
                Quick Search
              </h3>
              <p className="mt-3 text-muted leading-relaxed">
                Type a domain, audience, or keyword. Get structured ideas with
                difficulty ratings, MVP steps, and tech stack suggestions.
              </p>

              <ul className="mt-8 space-y-3">
                <FeatureItem>Instant results</FeatureItem>
                <FeatureItem>Difficulty & time estimates</FeatureItem>
                <FeatureItem>Stack recommendations</FeatureItem>
              </ul>
            </Card>
          </Link>

          <Link to="/wizard" className="group animate-fade-in delay-200">
            <Card interactive variant="dark" className="h-full p-8">
              <div className="flex items-start justify-between">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10">
                  <Map className="h-6 w-6 text-white" />
                </div>
                <ArrowRight className="h-5 w-5 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>

              <h3 className="mt-8 font-display text-2xl text-white">
                Build Wizard
              </h3>
              <p className="mt-3 text-white/70 leading-relaxed">
                Start from a real problem. Discover pain points, explore solution
                angles, and generate a complete execution plan.
              </p>

              <ul className="mt-8 space-y-3">
                <FeatureItemLight>Problem discovery</FeatureItemLight>
                <FeatureItemLight>Solution landscape</FeatureItemLight>
                <FeatureItemLight>PRD & milestones export</FeatureItemLight>
              </ul>
            </Card>
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="animate-fade-in">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl text-ink">
            How the wizard works
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          <StepCard
            number={1}
            title="Define Context"
            description="Describe a domain, audience, or area you're curious about."
          />
          <StepCard
            number={2}
            title="Explore Problems"
            description="We generate high-value problem statements. Pick one that resonates."
          />
          <StepCard
            number={3}
            title="Plan & Execute"
            description="Get a full PRD, epics, milestones, and risk assessment."
          />
        </div>
      </section>

      {/* Why Not ChatGPT */}
      <section className="animate-fade-in">
        <div className="text-center mb-16">
          <Badge tone="neutral" icon={<MessageSquare className="h-3 w-3" />}>
            Fair Question
          </Badge>
          <h2 className="mt-4 font-display text-3xl md:text-4xl text-ink">
            Why not just use ChatGPT?
          </h2>
          <p className="mt-4 text-muted max-w-lg mx-auto">
            You could. But here's what you'd be missing.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* ChatGPT Column */}
          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-surface2 flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-muted" />
              </div>
              <span className="font-display text-lg text-muted">ChatGPT / Google</span>
            </div>
            <ul className="space-y-4">
              <ComparisonItem negative>Blank prompt — you figure out what to ask</ComparisonItem>
              <ComparisonItem negative>Generic responses without structure</ComparisonItem>
              <ComparisonItem negative>No frameworks, just raw conversation</ComparisonItem>
              <ComparisonItem negative>Copy-paste text, manual formatting</ComparisonItem>
              <ComparisonItem negative>Start from scratch every time</ComparisonItem>
            </ul>
          </Card>

          {/* WhatToBuild Column */}
          <Card variant="dark" className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-lg text-white">WhatToBuild</span>
            </div>
            <ul className="space-y-4">
              <ComparisonItemLight>Guided workflow: problem → solution → plan</ComparisonItemLight>
              <ComparisonItemLight>Structured JSON with ratings & estimates</ComparisonItemLight>
              <ComparisonItemLight>Expert prompts using JTBD, SIT, TRIZ, Blue Ocean</ComparisonItemLight>
              <ComparisonItemLight>One-click Markdown export for docs</ComparisonItemLight>
              <ComparisonItemLight>State persistence — resume anytime</ComparisonItemLight>
            </ul>
          </Card>
        </div>

        <p className="text-center mt-8 text-sm text-muted">
          Think of it as a <span className="text-ink font-medium">specialized interface</span> with expert-level prompts baked in.
        </p>
      </section>

      {/* Bottom CTA */}
      <section className="text-center py-16 animate-fade-in">
        <h2 className="font-display text-3xl md:text-4xl text-ink mb-8">
          Ready to build?
        </h2>
        <Link
          to="/wizard"
          className={buttonClassName({ variant: 'primary', size: 'lg' })}
        >
          Launch the Wizard
          <ArrowRight className="h-5 w-5" />
        </Link>
      </section>
    </div>
  )
}

function FeatureItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 text-sm text-muted">
      <span className="w-1.5 h-1.5 rounded-full bg-ink" />
      {children}
    </li>
  )
}

function FeatureItemLight({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 text-sm text-white/70">
      <span className="w-1.5 h-1.5 rounded-full bg-white" />
      {children}
    </li>
  )
}

function StepCard({
  number,
  title,
  description,
}: {
  number: number
  title: string
  description: string
}) {
  return (
    <div className="text-center">
      <div className="step-number mx-auto">{number}</div>
      <h3 className="mt-6 font-display text-xl text-ink">{title}</h3>
      <p className="mt-3 text-sm text-muted leading-relaxed">{description}</p>
    </div>
  )
}

function ComparisonItem({
  children,
  negative,
}: {
  children: React.ReactNode
  negative?: boolean
}) {
  return (
    <li className="flex items-start gap-3 text-sm text-muted">
      <span
        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
          negative ? 'bg-surface2' : 'bg-ink'
        }`}
      >
        {negative ? (
          <X className="h-3 w-3 text-muted" />
        ) : (
          <Check className="h-3 w-3 text-white" />
        )}
      </span>
      {children}
    </li>
  )
}

function ComparisonItemLight({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-sm text-white/80">
      <span className="mt-0.5 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
        <Check className="h-3 w-3 text-white" />
      </span>
      {children}
    </li>
  )
}
