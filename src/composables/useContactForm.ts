import { computed, type MaybeRefOrGetter, nextTick, reactive, ref, toValue } from 'vue'

import { sendContactMessage } from '@/services/contact'

export type ContactField = 'name' | 'email' | 'message'
type Status = 'idle' | 'sending' | 'success' | 'simulated' | 'error'

const FIELDS: ContactField[] = ['name', 'email', 'message']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const FEEDBACK: Partial<Record<Status, string>> = {
  success: 'contact.success',
  simulated: 'contact.simulated',
  error: 'contact.error',
}

export function useContactForm(locale: MaybeRefOrGetter<string>, idPrefix: string) {
  const fields = reactive({ name: '', email: '', message: '', website: '' })
  const touched = reactive<Record<ContactField, boolean>>({
    name: false,
    email: false,
    message: false,
  })
  const status = ref<Status>('idle')

  const validators: Record<ContactField, () => string | null> = {
    name: () => (fields.name.trim() ? null : 'contact.errors.nameRequired'),
    email: () => {
      const email = fields.email.trim()
      if (!email) return 'contact.errors.emailRequired'
      return EMAIL_PATTERN.test(email) ? null : 'contact.errors.emailInvalid'
    },
    message: () => (fields.message.trim() ? null : 'contact.errors.messageRequired'),
  }

  const errors = computed(
    () =>
      Object.fromEntries(
        FIELDS.map((field) => [field, touched[field] ? validators[field]() : null]),
      ) as Record<ContactField, string | null>,
  )

  const feedback = computed(() => FEEDBACK[status.value] ?? null)

  const touch = (field: ContactField) => {
    touched[field] = true
  }

  const reset = () => {
    Object.assign(fields, { name: '', email: '', message: '', website: '' })
    FIELDS.forEach((field) => (touched[field] = false))
  }

  async function submit() {
    FIELDS.forEach(touch)
    const invalid = FIELDS.find((field) => validators[field]())
    if (invalid) {
      await nextTick()
      document.getElementById(`${idPrefix}-${invalid}`)?.focus()
      return
    }

    status.value = 'sending'
    try {
      const result = await sendContactMessage({
        name: fields.name.trim(),
        email: fields.email.trim(),
        message: fields.message.trim(),
        locale: toValue(locale),
        website: fields.website,
      })
      status.value = result.simulated ? 'simulated' : 'success'
      reset()
    } catch {
      status.value = 'error'
    }
  }

  return { fields, errors, status, feedback, touch, submit }
}
