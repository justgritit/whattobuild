import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { z } from 'zod'
import {
  AlertTriangle,
  Check,
  ChevronRight,
  Download,
  Lightbulb,
  Loader2,
  Map,
  Rocket,
  Target,
  Trash2,
  Zap,
} from 'lucide-react'
import {
  generateProblems,
  generateSolutions,
  generateExecutionPlan,
  type WizardProblem,
  type SolutionLandscape,
  type SolutionAngle,
  type ExecutionPlan,
} from '../server/wizard.server'
import {
  WizardProblemSchema,
  SolutionAngleSchema,
  SolutionLandscapeSchema,
  ExecutionPlanSchema,
} from '../server/schemas'

import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { cn } from '../components/ui/cn'

// Zod schema for validating localStorage state
const WizardStateSchema = z.object({
  step: z.enum(['problem', 'solution', 'plan']),
  context: z.string(),
  constraints: z.string(),
  problems: z.object({
    problems: z.array(WizardProblemSchema),
  }).nullable(),
  selectedProblem: WizardProblemSchema.nullable(),
  solutions: SolutionLandscapeSchema.nullable(),
  selectedSolution: SolutionAngleSchema.nullable(),
  plan: ExecutionPlanSchema.nullable(),
})

export const Route = createFileRoute('/wizard')({
  component: Wizard,
})

type WizardStep = 'problem' | 'solution' | 'plan'

type WizardState = {
  step: WizardStep
  context: string
  constraints: string
  problems: { problems: WizardProblem[] } | null
  selectedProblem: WizardProblem | null
  solutions: SolutionLandscape | null
  selectedSolution: SolutionAngle | null
  plan: ExecutionPlan | null
}

const INITIAL_STATE: WizardState = {
  step: 'problem',
  context: '',
  constraints: '',
  problems: null,
  selectedProblem: null,
  solutions: null,
  selectedSolution: null,
  plan: null,
}

function Wizard() {
  const [state, setState] = useState<WizardState>(INITIAL_STATE)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('whattobuild_wizard_state')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        const validated = WizardStateSchema.safeParse(parsed)

        if (validated.success) {
          setState(validated.data)
        } else {
          // Invalid state structure - clear it
          console.warn('Invalid saved wizard state, clearing:', validated.error.message)
          localStorage.removeItem('whattobuild_wizard_state')
        }
      } catch (e) {
        console.error('Failed to parse saved state', e)
        localStorage.removeItem('whattobuild_wizard_state')
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('whattobuild_wizard_state', JSON.stringify(state))
  }, [state])

  const updateState = (updates: Partial<WizardState>) => {
    setState((prev) => ({ ...prev, ...updates }))
  }

  const resetWizard = () => {
    if (confirm('Are you sure you want to start over?')) {
      setState(INITIAL_STATE)
      localStorage.removeItem('whattobuild_wizard_state')
    }
  }

  const handleGenerateProblems = async () => {
    if (!state.context.trim()) return
    setIsLoading(true)
    setError(null)
    try {
      const result = await generateProblems({
        data: { context: state.context, constraints: state.constraints },
      })
      updateState({ problems: result, selectedProblem: null, solutions: null, plan: null })
    } catch (err: any) {
      setError(err.message || 'Failed to generate problems')
    } finally {
      setIsLoading(false)
    }
  }

  const handleGenerateSolutions = async () => {
    if (!state.selectedProblem) return
    setIsLoading(true)
    setError(null)
    try {
      const result = await generateSolutions({
        data: { problem: state.selectedProblem },
      })
      updateState({ solutions: result, selectedSolution: null, plan: null, step: 'solution' })
    } catch (err: any) {
      setError(err.message || 'Failed to generate solutions')
    } finally {
      setIsLoading(false)
    }
  }

  const handleGeneratePlan = async () => {
    if (!state.selectedProblem || !state.selectedSolution) return
    setIsLoading(true)
    setError(null)
    try {
      const result = await generateExecutionPlan({
        data: { problem: state.selectedProblem, solution: state.selectedSolution },
      })
      updateState({ plan: result, step: 'plan' })
    } catch (err: any) {
      setError(err.message || 'Failed to generate plan')
    } finally {
      setIsLoading(false)
    }
  }

  const exportMarkdown = () => {
    if (!state.plan || !state.selectedProblem || !state.selectedSolution) return

    const md = `# ${state.plan.prd.title}

## The Problem
**Statement:** ${state.selectedProblem.statement}
**Job to be Done:** ${state.selectedProblem.jobToBeDone}
**Pain Point:** ${state.selectedProblem.painPoint}

## The Solution
**Approach:** ${state.selectedSolution.title}
**Description:** ${state.selectedSolution.approach}
**Differentiation:** ${state.selectedSolution.differentiation}

---

## Product Requirements

**Elevator Pitch:** ${state.plan.prd.elevatorPitch}

**Target Audience:** ${state.plan.prd.targetAudience}

**Core Value Proposition:** ${state.plan.prd.coreValueProp}

## Milestones

${state.plan.milestones.map((m) => `### ${m.title} (${m.duration})
${m.deliverables.map((d) => `- ${d}`).join('\n')}`).join('\n\n')}

## Epics & User Stories

${state.plan.epics.map((e) => `### ${e.title}
${e.userStories.map((s) => `- [ ] ${s}`).join('\n')}`).join('\n\n')}

## Risk Assessment

${state.plan.risks.map((r) => `- **[${r.severity}]** ${r.risk}
  - Mitigation: ${r.mitigation}`).join('\n')}

---
*Generated with WhatToBuild*
`
    const blob = new Blob([md], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url

    // Sanitize filename: remove special chars, replace spaces, limit length
    const safeFilename = state.plan.prd.title
      .replace(/[^a-z0-9\s-]/gi, '') // Remove special chars
      .replace(/\s+/g, '-') // Replace spaces with dashes
      .replace(/-+/g, '-') // Collapse multiple dashes
      .toLowerCase()
      .slice(0, 50) // Limit length
      .replace(/^-|-$/g, '') // Remove leading/trailing dashes

    a.download = `${safeFilename || 'untitled'}-plan.md`
    a.click()
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between mb-10 animate-fade-in">
        <div>
          <Badge tone="accent" icon={<Map className="h-3 w-3" />}>
            Build Wizard
          </Badge>
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-ink">
            Problem to <span className="italic">plan</span>
          </h1>
          <p className="mt-3 text-muted max-w-lg">
            Start from a real problem, explore solutions, and generate a complete execution plan.
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={resetWizard}
          className="text-danger hover:bg-danger-light self-start"
        >
          <Trash2 className="h-4 w-4" />
          Reset
        </Button>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-2 mb-10 animate-fade-in delay-100">
        <StepIndicator
          step={1}
          label="Problem"
          icon={<Target className="h-4 w-4" />}
          active={state.step === 'problem'}
          completed={!!state.selectedProblem}
          onClick={() => updateState({ step: 'problem' })}
        />
        <div className="flex-1 h-px bg-border" />
        <StepIndicator
          step={2}
          label="Solution"
          icon={<Lightbulb className="h-4 w-4" />}
          active={state.step === 'solution'}
          completed={!!state.selectedSolution}
          onClick={() => state.selectedProblem && updateState({ step: 'solution' })}
          disabled={!state.selectedProblem}
        />
        <div className="flex-1 h-px bg-border" />
        <StepIndicator
          step={3}
          label="Execute"
          icon={<Rocket className="h-4 w-4" />}
          active={state.step === 'plan'}
          completed={!!state.plan}
          onClick={() => state.selectedSolution && updateState({ step: 'plan' })}
          disabled={!state.selectedSolution}
        />
      </div>

      {/* Error */}
      {error && (
        <Card variant="outline" className="mb-8 p-4 border-danger/30 bg-danger-light animate-fade-in">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-danger shrink-0 mt-0.5" />
            <p className="text-danger text-sm">{error}</p>
          </div>
        </Card>
      )}

      {/* Step Content */}
      <div className="min-h-[500px]">
        {/* STEP 1: Problem Discovery */}
        {state.step === 'problem' && (
          <div className="animate-fade-in">
            <Card className="p-6 mb-8">
              <h2 className="font-display text-xl text-ink mb-4">
                What domain are you interested in?
              </h2>
              <Input
                value={state.context}
                onChange={(e) => updateState({ context: e.target.value })}
                placeholder="e.g. Remote work for junior developers, Urban gardening, Freelance finance..."
                className="mb-4"
              />
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="flex-1">
                  <label className="text-sm font-medium text-muted mb-2 block">
                    Constraints (optional)
                  </label>
                  <Input
                    value={state.constraints}
                    onChange={(e) => updateState({ constraints: e.target.value })}
                    placeholder="e.g. no hardware, solopreneur-friendly, low budget..."
                  />
                </div>
                <Button
                  onClick={handleGenerateProblems}
                  disabled={isLoading || !state.context.trim()}
                >
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      Find Problems
                      <Zap className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </Card>

            {/* Problems Grid */}
            {state.problems?.problems && (
              <div className="grid gap-4 md:grid-cols-2">
                {state.problems.problems.map((p, idx) => {
                  const selected = state.selectedProblem?.id === p.id
                  return (
                    <Card
                      key={p.id}
                      interactive
                      onClick={() => updateState({ selectedProblem: p })}
                      className={cn(
                        'p-5 animate-fade-in-up',
                        selected && 'ring-2 ring-ink bg-surface2',
                      )}
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <Badge tone="neutral" className="font-mono text-xs">
                          Score: {p.opportunityScore}/10
                        </Badge>
                        {selected && (
                          <div className="w-5 h-5 rounded-full bg-ink text-white flex items-center justify-center">
                            <Check className="h-3 w-3" />
                          </div>
                        )}
                      </div>
                      <h3 className="font-display text-lg text-ink mb-3">
                        {p.statement}
                      </h3>
                      <div className="space-y-2 text-sm">
                        <p className="text-muted">
                          <span className="font-medium text-ink">Pain:</span> {p.painPoint}
                        </p>
                        <p className="text-muted">
                          <span className="font-medium text-ink">Job:</span> {p.jobToBeDone}
                        </p>
                      </div>
                    </Card>
                  )
                })}
              </div>
            )}

            {/* Next Button */}
            {state.selectedProblem && (
              <div className="mt-8 flex justify-end animate-fade-in">
                <Button
                  size="lg"
                  onClick={() => {
                    updateState({ step: 'solution' })
                    if (!state.solutions) handleGenerateSolutions()
                  }}
                >
                  Explore Solutions
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: Solution Exploration */}
        {state.step === 'solution' && state.selectedProblem && (
          <div className="animate-slide-in-right">
            {/* Context Card */}
            <Card className="p-4 mb-8 bg-surface2 border-ink/10">
              <p className="text-xs font-medium uppercase tracking-wider text-muted mb-1">
                Selected Problem
              </p>
              <p className="font-display text-lg text-ink">
                {state.selectedProblem.statement}
              </p>
            </Card>

            {!state.solutions && !isLoading && (
              <div className="text-center py-12">
                <Button onClick={handleGenerateSolutions} size="lg">
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      Generate Solutions
                      <Lightbulb className="h-5 w-5" />
                    </>
                  )}
                </Button>
              </div>
            )}

            {isLoading && !state.solutions && (
              <div className="text-center py-16 animate-fade-in">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface2 mb-4">
                  <Loader2 className="h-8 w-8 text-ink animate-spin" />
                </div>
                <p className="text-muted">Exploring solution space...</p>
              </div>
            )}

            {state.solutions && (
              <div className="space-y-10">
                {/* Existing Alternatives */}
                <section>
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="font-display text-xl text-ink">
                      Existing Alternatives
                    </h2>
                    <Badge tone="warning" className="text-xs uppercase">
                      Unverified
                    </Badge>
                  </div>
                  <p className="text-sm text-muted mb-4">
                    These are AI-generated leads. Verify before committing.
                  </p>
                  <div className="grid gap-4 md:grid-cols-3">
                    {state.solutions.existingAlternativesUnverified.map((alt) => (
                      <Card key={alt.name} className="p-4">
                        <h4 className="font-medium text-ink mb-2">{alt.name}</h4>
                        <p className="text-sm text-muted mb-3">{alt.description}</p>
                        <p className="text-xs text-danger">
                          <span className="font-medium">Weakness:</span> {alt.weakness}
                        </p>
                      </Card>
                    ))}
                  </div>
                </section>

                {/* Innovative Angles */}
                <section>
                  <h2 className="font-display text-xl text-ink mb-4">
                    Innovative Angles
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {state.solutions.innovativeAngles.map((angle, idx) => {
                      const selected = state.selectedSolution?.id === angle.id
                      return (
                        <Card
                          key={angle.id}
                          interactive
                          onClick={() => updateState({ selectedSolution: angle })}
                          className={cn(
                            'p-5 animate-fade-in-up',
                            selected && 'ring-2 ring-ink bg-surface2',
                          )}
                          style={{ animationDelay: `${idx * 50}ms` }}
                        >
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <Badge tone="accent" className="text-xs">
                              {angle.approach}
                            </Badge>
                            {selected && (
                              <div className="w-5 h-5 rounded-full bg-ink text-white flex items-center justify-center">
                                <Check className="h-3 w-3" />
                              </div>
                            )}
                          </div>
                          <h3 className="font-display text-lg text-ink mb-2">
                            {angle.title}
                          </h3>
                          <p className="text-sm text-muted mb-4">
                            {angle.description}
                          </p>
                          <div className="p-3 bg-surface2 rounded-xl text-sm text-muted">
                            <span className="font-medium text-ink">Differentiation:</span>{' '}
                            {angle.differentiation}
                          </div>
                        </Card>
                      )
                    })}
                  </div>
                </section>

                {/* Next Button */}
                {state.selectedSolution && (
                  <div className="flex justify-end animate-fade-in">
                    <Button
                      size="lg"
                      onClick={() => {
                        updateState({ step: 'plan' })
                        if (!state.plan) handleGeneratePlan()
                      }}
                    >
                      Create Execution Plan
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* STEP 3: Execution Plan */}
        {state.step === 'plan' && state.selectedProblem && state.selectedSolution && (
          <div className="animate-slide-in-right pb-12">
            {/* Context Cards */}
            <div className="grid gap-4 md:grid-cols-2 mb-8">
              <Card className="p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-muted2 mb-1">
                  Problem
                </p>
                <p className="text-sm text-ink">{state.selectedProblem.statement}</p>
              </Card>
              <Card variant="dark" className="p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-white/70 mb-1">
                  Solution
                </p>
                <p className="text-sm text-white">{state.selectedSolution.title}</p>
              </Card>
            </div>

            {!state.plan && !isLoading && (
              <div className="text-center py-12">
                <Button onClick={handleGeneratePlan} size="lg">
                  Generate Full Plan
                  <Rocket className="h-5 w-5" />
                </Button>
                <p className="text-sm text-muted mt-3">
                  Generates PRD, epics, milestones, and risks.
                </p>
              </div>
            )}

            {isLoading && !state.plan && (
              <div className="text-center py-16 animate-fade-in">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface2 mb-4">
                  <Loader2 className="h-8 w-8 text-ink animate-spin" />
                </div>
                <p className="text-muted">Building your execution plan...</p>
              </div>
            )}

            {state.plan && (
              <div className="space-y-10 animate-fade-in">
                {/* Header with Export */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <h2 className="font-display text-3xl text-ink">
                    {state.plan.prd.title}
                  </h2>
                  <Button variant="secondary" onClick={exportMarkdown}>
                    <Download className="h-4 w-4" />
                    Export Markdown
                  </Button>
                </div>

                {/* PRD */}
                <Card className="p-6">
                  <div className="flex gap-2 mb-4">
                    <Badge tone="accent">PRD</Badge>
                    <Badge tone="neutral">MVP</Badge>
                  </div>

                  <blockquote className="font-display text-xl text-ink italic border-l-4 border-ink pl-4 mb-6">
                    "{state.plan.prd.elevatorPitch}"
                  </blockquote>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-medium uppercase tracking-wider text-muted2 mb-2">
                        Target Audience
                      </h4>
                      <p className="text-sm text-muted">{state.plan.prd.targetAudience}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-medium uppercase tracking-wider text-muted2 mb-2">
                        Core Value Prop
                      </h4>
                      <p className="text-sm text-muted">{state.plan.prd.coreValueProp}</p>
                    </div>
                  </div>
                </Card>

                {/* Milestones & Epics */}
                <div className="grid gap-8 md:grid-cols-2">
                  {/* Milestones */}
                  <section>
                    <h3 className="font-display text-xl text-ink mb-4 flex items-center gap-2">
                      <Rocket className="h-5 w-5" />
                      Milestones
                    </h3>
                    <div className="space-y-4">
                      {state.plan.milestones.map((m, i) => (
                        <Card key={i} className="p-4">
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <h4 className="font-medium text-ink">{m.title}</h4>
                            <Badge tone="accent" className="text-xs shrink-0">
                              {m.duration}
                            </Badge>
                          </div>
                          <ul className="space-y-1.5">
                            {m.deliverables.map((d, j) => (
                              <li key={j} className="text-sm text-muted flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-ink mt-1.5 shrink-0" />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </Card>
                      ))}
                    </div>
                  </section>

                  {/* Epics */}
                  <section>
                    <h3 className="font-display text-xl text-ink mb-4 flex items-center gap-2">
                      <Check className="h-5 w-5" />
                      Key Epics
                    </h3>
                    <div className="space-y-4">
                      {state.plan.epics.map((epic, i) => (
                        <Card key={i} className="p-4">
                          <h4 className="font-medium text-ink mb-3">{epic.title}</h4>
                          <ul className="space-y-2">
                            {epic.userStories.map((s, j) => (
                              <li key={j} className="text-sm text-muted flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-ink mt-1.5 shrink-0" />
                                {s}
                              </li>
                            ))}
                          </ul>
                        </Card>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Risks */}
                <Card variant="outline" className="p-6">
                  <h3 className="font-display text-xl text-ink mb-4 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Risk Assessment
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {state.plan.risks.map((risk, i) => (
                      <div key={i} className="p-4 bg-surface2 rounded-xl">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <span className="font-medium text-ink text-sm">{risk.risk}</span>
                          <Badge
                            tone={risk.severity === 'High' ? 'accent' : 'neutral'}
                            className="text-xs uppercase shrink-0"
                          >
                            {risk.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted">
                          <span className="font-medium text-ink">Mitigation:</span>{' '}
                          {risk.mitigation}
                        </p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function StepIndicator({
  step,
  label,
  icon,
  active,
  completed,
  onClick,
  disabled,
}: {
  step: number
  label: string
  icon: React.ReactNode
  active: boolean
  completed: boolean
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all',
        active && 'bg-ink text-white',
        !active && completed && 'bg-surface2 text-ink',
        !active && !completed && 'bg-surface2 text-muted',
        disabled && 'opacity-50 cursor-not-allowed',
        !disabled && 'cursor-pointer hover:opacity-80',
      )}
    >
      {completed && !active ? (
        <Check className="h-4 w-4" />
      ) : (
        icon
      )}
      <span className="hidden sm:inline">{label}</span>
    </button>
  )
}
