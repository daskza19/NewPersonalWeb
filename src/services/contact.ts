import type { ContactApiResponse, ContactPayload } from '@/types/contact'

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || `${import.meta.env.BASE_URL}api/contact`

export async function sendContactMessage(payload: ContactPayload): Promise<ContactApiResponse> {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  const body = (await response.json().catch(() => ({ ok: false }))) as ContactApiResponse
  if (!response.ok || !body.ok) throw new Error(body.error ?? `contact_${response.status}`)
  return body
}
