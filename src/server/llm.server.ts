import OpenAI from 'openai'
import { zodTextFormat } from 'openai/helpers/zod'
import type { z } from 'zod'

// ============================================
// OPENAI CLIENT (singleton)
// ============================================

let client: OpenAI | null = null

function getClient(): OpenAI {
  if (!client) {
    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      throw new Error(
        'Configuration error: OPENAI_API_KEY is missing. Please create a .env file with this key.'
      )
    }
    client = new OpenAI({ apiKey })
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
      throw new Error('No parsed output received from OpenAI')
    }

    return response.output_parsed
  } catch (error) {
    // Handle specific OpenAI errors
    if (error instanceof OpenAI.LengthFinishReasonError) {
      console.error('Response truncated due to length')
      throw new Error('Response was too long and got truncated. Try a simpler query.')
    }
    if (error instanceof OpenAI.ContentFilterFinishReasonError) {
      console.error('Response blocked by content filter')
      throw new Error('Response was blocked by content filter. Please try a different query.')
    }

    // Re-throw other errors
    console.error('OpenAI API error:', error)
    throw error
  }
}
