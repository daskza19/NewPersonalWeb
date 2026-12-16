<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = withDefaults(
  defineProps<{
    id: string
    label: string
    type?: string
    placeholder?: string
    autocomplete?: string
    error?: string | null
    multiline?: boolean
    required?: boolean
  }>(),
  {
    type: 'text',
    placeholder: undefined,
    autocomplete: undefined,
    error: null,
    multiline: false,
    required: false,
  },
)

const emit = defineEmits<{ blur: [] }>()
const model = defineModel<string>({ required: true })

const { t } = useI18n()

const controlAttrs = computed(() => ({
  placeholder: props.placeholder,
  autocomplete: props.autocomplete,
  required: props.required,
  'aria-invalid': props.error ? true : undefined,
  'aria-describedby': props.error ? `${props.id}-error` : undefined,
}))
</script>

<template>
  <div class="field" :class="{ 'has-error': error }">
    <label :for="id" class="field__label">
      {{ label }}
      <span v-if="required" class="field__required" aria-hidden="true" />
      <span v-if="required" class="visually-hidden">{{ t('contact.fields.required') }}</span>
    </label>
    <textarea
      v-if="multiline"
      :id="id"
      v-model="model"
      v-bind="controlAttrs"
      class="field__control field__control--multiline"
      rows="5"
      @blur="emit('blur')"
    />
    <input
      v-else
      :id="id"
      v-model="model"
      v-bind="controlAttrs"
      class="field__control"
      :type="type"
      @blur="emit('blur')"
    />
    <p v-if="error" :id="`${id}-error`" class="field__error">{{ error }}</p>
  </div>
</template>

<style scoped lang="scss">
.field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.field__label {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  @include eyebrow;
}

.field__required {
  width: 0.375rem;
  height: 0.375rem;
  border-radius: var(--radius-round);
  background: var(--color-ink);
}

.field__control {
  width: 100%;
  padding: var(--space-4) var(--space-4);
  border: 1px solid var(--color-glass-border);
  border-radius: var(--radius-md);
  font-size: var(--font-size-md);
  @include glass;
  outline: none;
  transition:
    border-color var(--duration-base) var(--ease-out),
    background-color var(--duration-base) var(--ease-out),
    box-shadow var(--duration-base) var(--ease-out);

  &::placeholder {
    color: var(--color-muted);
  }

  &:focus {
    border-color: var(--color-ink);
    background: var(--color-glass-strong);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-ink) 6%, transparent);
  }

  .has-error & {
    border-color: var(--color-danger);
  }
}

.field__control--multiline {
  min-height: 9rem;
  resize: vertical;
}

.field__error {
  font-size: var(--font-size-xs);
  color: var(--color-danger);
}
</style>
