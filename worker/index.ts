import { DEFAULT_CONTACT_FROM, DEFAULT_CONTACT_TO, handleContact } from '../server/contact.ts'
import type { ContactApiResponse } from '../src/types/contact.ts'

interface Env {
  RESEND_API_KEY?: string
  CONTACT_TO?: string
  CONTACT_FROM?: string
  ALLOWED_ORIGINS?: string
}

function corsHeaders(origin: string, allowed: string[]): Record<string, string> {
  const allowOrigin = allowed.length === 0 || allowed.includes(origin) ? origin || '*' : ''
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}

function json(body: ContactApiResponse, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json' },
  })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('Origin') ?? ''
    const allowed = (env.ALLOWED_ORIGINS ?? '')
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean)
    const cors = corsHeaders(origin, allowed)

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
    if (request.method !== 'POST')
      return json({ ok: false, error: 'method_not_allowed' }, 405, cors)
    if (allowed.length > 0 && !allowed.includes(origin)) {
      return json({ ok: false, error: 'origin_not_allowed' }, 403, cors)
    }

    const input = await request.json().catch(() => null)
    const result = await handleContact(input, {
      apiKey: env.RESEND_API_KEY,
      to: env.CONTACT_TO || DEFAULT_CONTACT_TO,
      from: env.CONTACT_FROM || DEFAULT_CONTACT_FROM,
    })

    return json(result.body, result.status, cors)
  },
}
