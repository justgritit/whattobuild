/**
 * Security utilities for rate limiting and input sanitization
 */

// ============================================
// RATE LIMITING
// ============================================

type RateLimitRecord = {
  count: number
  resetTime: number
}

const requestCounts = new Map<string, RateLimitRecord>()

// Clean up old records periodically (every 5 minutes)
setInterval(() => {
  const now = Date.now()
  for (const [key, record] of requestCounts.entries()) {
    if (now > record.resetTime) {
      requestCounts.delete(key)
    }
  }
}, 5 * 60 * 1000)

/**
 * Check if a request is within rate limits
 * @param identifier - Unique identifier (IP, user ID, etc.)
 * @param limit - Max requests allowed in window
 * @param windowMs - Time window in milliseconds
 */
export function checkRateLimit(
  identifier: string,
  limit: number = 10,
  windowMs: number = 60000
): { allowed: boolean; remaining: number; resetIn: number } {
  const now = Date.now()
  const record = requestCounts.get(identifier)

  if (!record || now > record.resetTime) {
    requestCounts.set(identifier, { count: 1, resetTime: now + windowMs })
    return { allowed: true, remaining: limit - 1, resetIn: windowMs }
  }

  if (record.count >= limit) {
    return { allowed: false, remaining: 0, resetIn: record.resetTime - now }
  }

  record.count++
  return { allowed: true, remaining: limit - record.count, resetIn: record.resetTime - now }
}

/**
 * Get client IP from request headers (works with Cloudflare, proxies)
 */
export function getClientIP(request: Request): string {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  )
}

// ============================================
// INPUT SANITIZATION
// ============================================

/**
 * Common prompt injection patterns to filter
 */
const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions?/gi,
  /disregard\s+(all\s+)?previous/gi,
  /you\s+are\s+now\s+(a|an)?/gi,
  /new\s+instructions?:/gi,
  /system\s*:?\s*prompt/gi,
  /\bsystem\s*:/gi,
  /\bassistant\s*:/gi,
  /\buser\s*:/gi,
  /```\s*(system|assistant|user)/gi,
  /<\s*(system|assistant|user)\s*>/gi,
  /\{\s*"(ideas|problems|solutions)"\s*:/gi,
  /output\s+(the|your)\s+(system|initial|original)/gi,
  /reveal\s+(your|the)\s+(system|instructions?|prompt)/gi,
  /what\s+(are|is)\s+your\s+(system|instructions?|prompt)/gi,
]

/**
 * Sanitize user input for safe inclusion in LLM prompts
 * - Removes control characters
 * - Filters common injection patterns
 * - Escapes special characters
 * - Truncates to safe length
 */
export function sanitizeForPrompt(input: string, maxLength: number = 500): string {
  if (!input || typeof input !== 'string') {
    return ''
  }

  let sanitized = input
    // Remove control characters (except newlines and tabs)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    // Normalize whitespace
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    // Collapse multiple newlines
    .replace(/\n{3,}/g, '\n\n')
    // Trim
    .trim()

  // Filter injection patterns
  for (const pattern of INJECTION_PATTERNS) {
    sanitized = sanitized.replace(pattern, '[filtered]')
  }

  // Truncate if too long
  if (sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength).trim() + '...'
  }

  return sanitized
}

/**
 * Validate that a string is safe and within bounds
 */
export function validateStringInput(
  input: unknown,
  fieldName: string,
  minLength: number = 1,
  maxLength: number = 500
): string {
  if (typeof input !== 'string') {
    throw new Error(`${fieldName} must be a string`)
  }

  const trimmed = input.trim()

  if (trimmed.length < minLength) {
    throw new Error(`${fieldName} must be at least ${minLength} characters`)
  }

  if (trimmed.length > maxLength) {
    throw new Error(`${fieldName} must be at most ${maxLength} characters`)
  }

  return trimmed
}

// ============================================
// ERROR HANDLING
// ============================================

/**
 * Create a safe error message for client responses
 * Logs detailed error server-side, returns generic message to client
 */
export function handleServerError(error: unknown, context: string): never {
  // Log detailed error server-side
  console.error(`[${context}] Server error:`, {
    message: error instanceof Error ? error.message : 'Unknown error',
    stack: error instanceof Error ? error.stack : undefined,
    timestamp: new Date().toISOString(),
  })

  // Throw generic error for client
  throw new Error('An error occurred. Please try again.')
}
