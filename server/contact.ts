import type { ContactApiResponse, ContactPayload } from '../src/types/contact.ts'
import { renderContactHtml, renderContactSubject, renderContactText } from './template.ts'

export interface ContactConfig {
  apiKey?: string
  to: string
  from: string
}

export interface ContactResult {
  status: number
  body: ContactApiResponse
}

export const DEFAULT_CONTACT_TO = 'josep.arbona@gmail.com'
export const DEFAULT_CONTACT_FROM = 'Portfolio <onboarding@resend.dev>'

const RESEND_URL = 'https://api.resend.com/emails'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const LIMITS = { name: 120, email: 200, message: 5000, locale: 10 }

const readString = (source: Record<string, unknown>, key: string, max: number) => {
  const value = source[key]
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export function parseContactPayload(input: unknown): ContactPayload | null {
  if (!input || typeof input !== 'object') return null
  const source = input as Record<string, unknown>

  const payload: ContactPayload = {
    name: readString(source, 'name', LIMITS.name),
    email: readString(source, 'email', LIMITS.email),
    message: readString(source, 'message', LIMITS.message),
    locale: readString(source, 'locale', LIMITS.locale) || 'ca',
    website: readString(source, 'website', 200),
  }

  if (!payload.name || !payload.message || !EMAIL_PATTERN.test(payload.email)) return null
  return payload
}

export async function sendWithResend(payload: ContactPayload, config: ContactConfig) {
  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: payload.email,
      subject: renderContactSubject(payload),
      html: renderContactHtml(payload),
      text: renderContactText(payload),
    }),
  })

  if (!response.ok) {
    throw new Error(`Resend responded ${response.status}: ${await response.text()}`)
  }
}

export async function handleContact(input: unknown, config: ContactConfig): Promise<ContactResult> {
  const payload = parseContactPayload(input)
  if (!payload) return { status: 400, body: { ok: false, error: 'invalid_payload' } }
  if (payload.website) return { status: 200, body: { ok: true } }
  if (!config.apiKey) return { status: 500, body: { ok: false, error: 'missing_api_key' } }

  try {
    await sendWithResend(payload, config)
    return { status: 200, body: { ok: true } }
  } catch (error) {
    console.error('[contact]', error)
    return { status: 502, body: { ok: false, error: 'send_failed' } }
  }
}
