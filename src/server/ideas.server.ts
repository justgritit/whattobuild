import { createServerFn } from '@tanstack/react-start'
import { callOpenAI } from './llm.server'
import { BuildIdeasResponseSchema, type BuildIdea } from './schemas'

// Re-export type for use in components
export type { BuildIdea } from './schemas'

type SearchInput = {
  query: string
  count?: number
}

export const searchBuildIdeas = createServerFn({ method: 'POST' })
  .inputValidator((data: SearchInput) => {
    if (!data.query || typeof data.query !== 'string' || data.query.trim().length < 2) {
      throw new Error('Query must be a string of at least 2 characters')
    }
    if (data.query.length > 500) {
      throw new Error('Query is too long (max 500 characters)')
    }
    return {
      query: data.query,
      count: data.count && data.count > 0 && data.count <= 10 ? data.count : 6,
    }
  })
  .handler(async ({ data }) => {
    const prompt = `
You are a startup idea generator. The user wants to build something related to: "${data.query}".
Generate ${data.count} distinct, actionable build ideas.

Each idea must have:
- title: A catchy, memorable name for the product/service
- oneLiner: One sentence description of what it does
- mvpSteps: Exactly 3 key steps to build the MVP
- stack: Array of recommended technologies (3-5 items)
- difficulty: One of "Easy", "Medium", or "Hard"
- timeToMvp: Realistic time estimate (e.g. "1 weekend", "2 weeks", "1 month")

Focus on practical, buildable ideas with clear value propositions.
`.trim()

    const result = await callOpenAI(
      BuildIdeasResponseSchema,
      'build_ideas_response',
      prompt,
      'You are a startup idea generator. Output structured, actionable build ideas.'
    )

    return result.ideas
  })
