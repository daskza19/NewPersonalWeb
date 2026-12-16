export interface ContactPayload {
  name: string
  email: string
  message: string
  locale: string
  website?: string
}

export interface ContactApiResponse {
  ok: boolean
  error?: string
  simulated?: boolean
}
