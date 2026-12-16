import type { IncomingMessage, ServerResponse } from 'node:http'

import type { Plugin } from 'vite'

import {
  type ContactConfig,
  type ContactResult,
  DEFAULT_CONTACT_FROM,
  DEFAULT_CONTACT_TO,
  handleContact,
  parseContactPayload,
} from './contact.ts'

const ROUTE = '/api/contact'
const MAX_BODY = 20_000

function readJson(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve) => {
    let raw = ''
    req.on('data', (chunk: Buffer) => {
      raw += chunk.toString()
      if (raw.length > MAX_BODY) req.destroy()
    })
    req.on('end', () => {
      try {
        resolve(JSON.parse(raw))
      } catch {
        resolve(null)
      }
    })
    req.on('error', () => resolve(null))
  })
}

function simulate(input: unknown): ContactResult {
  const payload = parseContactPayload(input)
  if (!payload) return { status: 400, body: { ok: false, error: 'invalid_payload' } }
  if (payload.website) return { status: 200, body: { ok: true } }
  console.info('\n[contact] RESEND_API_KEY missing: email simulated, nothing was sent.\n', payload)
  return { status: 200, body: { ok: true, simulated: true } }
}

export function contactDevApi(env: Record<string, string>): Plugin {
  const config: ContactConfig = {
    apiKey: env.RESEND_API_KEY,
    to: env.CONTACT_TO || DEFAULT_CONTACT_TO,
    from: env.CONTACT_FROM || DEFAULT_CONTACT_FROM,
  }

  const middleware = async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (req.method !== 'POST' || !req.url?.split('?')[0]?.endsWith(ROUTE)) return next()

    const input = await readJson(req)
    const result = config.apiKey ? await handleContact(input, config) : simulate(input)

    res.statusCode = result.status
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(result.body))
  }

  return {
    name: 'contact-dev-api',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}
