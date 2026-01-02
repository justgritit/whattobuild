import { createServerFn } from '@tanstack/react-start'
import { callOpenAI } from './llm.server'
import {
  ProblemsResponseSchema,
  SolutionLandscapeSchema,
  ExecutionPlanSchema,
  type WizardProblem,
  type SolutionAngle,
  type SolutionLandscape,
  type ExecutionPlan,
} from './schemas'

// Re-export types for use in components
export type {
  WizardProblem,
  SolutionAngle,
  SolutionLandscape,
  ExecutionPlan,
} from './schemas'

// Also export ExistingAlternative if needed
export type { ExistingAlternative } from './schemas'

// ============================================
// INPUT TYPES
// ============================================

type GenerateProblemsInput = {
  context: string
  constraints?: string
  count?: number
}

type GenerateSolutionsInput = {
  problem: WizardProblem
  preferences?: string
}

type GenerateExecutionInput = {
  problem: WizardProblem
  solution: SolutionAngle
}

// ============================================
// SERVER FUNCTIONS
// ============================================

/**
 * Step 1: Generate problem statements using Design Thinking & JTBD frameworks
 */
export const generateProblems = createServerFn({ method: 'POST' })
  .inputValidator((data: GenerateProblemsInput) => {
    if (!data.context || data.context.length < 2) {
      throw new Error('Context is too short')
    }
    return data
  })
  .handler(async ({ data }) => {
    const count = data.count || 5

    const prompt = `
You are an expert product manager using Design Thinking and Jobs-to-be-Done (JTBD) frameworks.
The user is interested in: "${data.context}".
${data.constraints ? `Constraints: ${data.constraints}` : ''}

Generate ${count} distinct, high-value problem statements or opportunities in this space.
Focus on "pain points" and "unmet needs".

Each problem must have:
- id: A unique short identifier (e.g., "p1", "p2")
- statement: A clear, specific problem statement
- jobToBeDone: The functional/emotional job the user is hiring for
- painPoint: The specific friction or frustration point
- opportunityScore: A number from 1-10 estimating market/impact potential
- rationale: Brief explanation of why this score
`.trim()

    const result = await callOpenAI(
      ProblemsResponseSchema,
      'problems_response',
      prompt,
      'You are an expert product manager. Identify high-value problems using Design Thinking and JTBD frameworks.'
    )

    return result
  })

/**
 * Step 2: Generate solution landscape using innovation frameworks
 */
export const generateSolutions = createServerFn({ method: 'POST' })
  .inputValidator((data: GenerateSolutionsInput) => data)
  .handler(async ({ data }) => {
    const prompt = `
You are an expert innovator using frameworks like SIT (Systematic Inventive Thinking), TRIZ, and Blue Ocean Strategy.

The problem is: "${data.problem.statement}"
Pain point: "${data.problem.painPoint}"
JTBD: "${data.problem.jobToBeDone}"
${data.preferences ? `User preferences: ${data.preferences}` : ''}

Your task:
1. Identify 3-5 potential existing solutions or competitors (real or representative). Mark them ALL as unverified (unverified: true).
2. Generate 4 distinct innovative solution angles to solve this problem.

For innovative angles, apply different thinking tools:
- SIT: Subtraction, Multiplication, Division, Task Unification, Attribute Dependency
- TRIZ: Contradiction resolution, Ideality
- BlueOcean: Create new market space, make competition irrelevant
- Conventional: Proven approaches with a twist

Each angle must have:
- id: Unique identifier (e.g., "s1", "s2")
- title: Catchy name for the solution
- description: What it does and how it works
- differentiation: Why this is unique/better
- approach: One of "SIT", "TRIZ", "BlueOcean", or "Conventional"
`.trim()

    const result = await callOpenAI(
      SolutionLandscapeSchema,
      'solution_landscape',
      prompt,
      'You are an expert innovator. Generate solution landscapes using SIT, TRIZ, and Blue Ocean frameworks.'
    )

    return result
  })

/**
 * Step 3: Generate execution plan using Shape Up and Agile principles
 */
export const generateExecutionPlan = createServerFn({ method: 'POST' })
  .inputValidator((data: GenerateExecutionInput) => data)
  .handler(async ({ data }) => {
    const prompt = `
You are a technical product manager and engineering lead.

Problem: "${data.problem.statement}"
Chosen Solution: "${data.solution.title} - ${data.solution.description}"

Create a concrete execution plan for the MVP (Minimum Viable Product) using "Shape Up" and Agile principles.

The plan must include:

1. PRD (Product Requirements Document):
   - title: Product name
   - elevatorPitch: One compelling sentence
   - targetAudience: Who this is for
   - coreValueProp: The main value delivered

2. Epics (3-4 major work streams):
   - title: Epic name
   - userStories: Array of 3-5 user stories in "As a [user], I want [goal], so that [benefit]" format

3. Milestones (3-4 phases):
   - title: Milestone name
   - duration: Realistic time estimate (e.g., "1 week", "2 weeks")
   - deliverables: Array of specific deliverables

4. Risks (3-5 potential risks):
   - risk: What could go wrong
   - mitigation: How to prevent or handle it
   - severity: "Low", "Medium", or "High"
`.trim()

    const result = await callOpenAI(
      ExecutionPlanSchema,
      'execution_plan',
      prompt,
      'You are a technical product manager. Create detailed, actionable execution plans using Shape Up and Agile principles.'
    )

    return result
  })
