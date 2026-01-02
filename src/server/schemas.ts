import { z } from 'zod'

// ============================================
// BUILD IDEAS (Search)
// ============================================

export const BuildIdeaSchema = z.object({
  title: z.string(),
  oneLiner: z.string(),
  mvpSteps: z.array(z.string()),
  stack: z.array(z.string()),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  timeToMvp: z.string(),
})

export const BuildIdeasResponseSchema = z.object({
  ideas: z.array(BuildIdeaSchema),
})

// ============================================
// WIZARD - PROBLEM DISCOVERY
// ============================================

export const WizardProblemSchema = z.object({
  id: z.string(),
  statement: z.string(),
  jobToBeDone: z.string(),
  painPoint: z.string(),
  opportunityScore: z.number().min(1).max(10),
  rationale: z.string(),
})

export const ProblemsResponseSchema = z.object({
  problems: z.array(WizardProblemSchema),
})

// ============================================
// WIZARD - SOLUTION EXPLORATION
// ============================================

export const SolutionAngleSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  differentiation: z.string(),
  approach: z.enum(['SIT', 'TRIZ', 'BlueOcean', 'Conventional']),
})

export const ExistingAlternativeSchema = z.object({
  name: z.string(),
  description: z.string(),
  weakness: z.string(),
  unverified: z.boolean(),
})

export const SolutionLandscapeSchema = z.object({
  existingAlternativesUnverified: z.array(ExistingAlternativeSchema),
  innovativeAngles: z.array(SolutionAngleSchema),
})

// ============================================
// WIZARD - EXECUTION PLAN
// ============================================

export const ExecutionPlanSchema = z.object({
  prd: z.object({
    title: z.string(),
    elevatorPitch: z.string(),
    targetAudience: z.string(),
    coreValueProp: z.string(),
  }),
  epics: z.array(
    z.object({
      title: z.string(),
      userStories: z.array(z.string()),
    })
  ),
  milestones: z.array(
    z.object({
      title: z.string(),
      duration: z.string(),
      deliverables: z.array(z.string()),
    })
  ),
  risks: z.array(
    z.object({
      risk: z.string(),
      mitigation: z.string(),
      severity: z.enum(['Low', 'Medium', 'High']),
    })
  ),
})

// ============================================
// INFERRED TYPES (export for use in components)
// ============================================

export type BuildIdea = z.infer<typeof BuildIdeaSchema>
export type WizardProblem = z.infer<typeof WizardProblemSchema>
export type SolutionAngle = z.infer<typeof SolutionAngleSchema>
export type ExistingAlternative = z.infer<typeof ExistingAlternativeSchema>
export type SolutionLandscape = z.infer<typeof SolutionLandscapeSchema>
export type ExecutionPlan = z.infer<typeof ExecutionPlanSchema>
