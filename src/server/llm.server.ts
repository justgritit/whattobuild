import OpenAI from 'openai'
import { zodTextFormat } from 'openai/helpers/zod'
import type { z } from 'zod'

// ============================================
// OPENAI CLIENT (singleton with key validation)
// ============================================

let client: OpenAI | null = null
let clientApiKey: string | null = null

function getClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) {
    console.error('OPENAI_API_KEY is missing from environment')
    throw new Error('Service configuration error. Please try again later.')
  }

  // Recreate client if key changed (supports key rotation)
  if (!client || clientApiKey !== apiKey) {
    client = new OpenAI({ apiKey })
    clientApiKey = apiKey
  }

  return client
}

// ============================================
// RESPONSES API WITH STRUCTURED OUTPUTS
// ============================================

/**
 * Call OpenAI Responses API with Zod schema for structured outputs.
 *
 * @param schema - Zod schema defining the expected response structure
 * @param schemaName - Name for the schema (used in API call)
 * @param input - User prompt / input text
 * @param instructions - System instructions (optional)
 * @returns Parsed and validated response matching the schema type
 */
export async function callOpenAI<T extends z.ZodType>(
  schema: T,
  schemaName: string,
  input: string,
  instructions: string = 'You are a helpful assistant that outputs structured JSON.',
): Promise<z.infer<T>> {
  const openai = getClient()
  const model = process.env.OPENAI_MODEL ?? 'gpt-4o-mini'

  try {
    const response = await openai.responses.parse({
      model,
      instructions,
      input,
      text: {
        format: zodTextFormat(schema, schemaName),
      },
    })

    if (!response.output_parsed) {
      console.error('No parsed output received from OpenAI')
      throw new Error('Failed to generate content. Please try again.')
    }

    return response.output_parsed
  } catch (error) {
    // Handle specific OpenAI errors with safe messages
    if (error instanceof OpenAI.LengthFinishReasonError) {
      console.error('OpenAI response truncated due to length')
      throw new Error('Response was too long. Try a simpler query.')
    }

    if (error instanceof OpenAI.ContentFilterFinishReasonError) {
      console.error('OpenAI response blocked by content filter')
      throw new Error('Content could not be generated. Please try a different query.')
    }

    // Handle rate limiting
    if (error instanceof OpenAI.RateLimitError) {
      console.error('OpenAI rate limit exceeded')
      throw new Error('Service is busy. Please try again in a moment.')
    }

    // Handle authentication errors
    if (error instanceof OpenAI.AuthenticationError) {
      console.error('OpenAI authentication failed - check API key')
      throw new Error('Service configuration error. Please try again later.')
    }

    // Log detailed error server-side only
    console.error('OpenAI API error:', {
      name: error instanceof Error ? error.name : 'Unknown',
      message: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString(),
    })

    // Return generic error to client
    throw new Error('An error occurred while generating content. Please try again.')
  }
}
