<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import AppButton from '@/components/ui/AppButton.vue'
import ArrowIcon from '@/components/ui/ArrowIcon.vue'
import FormField from '@/components/ui/FormField.vue'
import { useContactForm } from '@/composables/useContactForm'

const ID_PREFIX = 'contact'

const { t, locale } = useI18n()
const { fields, errors, status, feedback, touch, submit } = useContactForm(locale, ID_PREFIX)

const errorText = (key: string | null) => (key ? t(key) : null)
</script>

<template>
  <form class="form" novalidate @submit.prevent="submit">
    <div class="form__row">
      <FormField
        :id="`${ID_PREFIX}-name`"
        v-model="fields.name"
        :label="t('contact.fields.name')"
        :placeholder="t('contact.fields.namePlaceholder')"
        :error="errorText(errors.name)"
        autocomplete="name"
        required
        @blur="touch('name')"
      />
      <FormField
        :id="`${ID_PREFIX}-email`"
        v-model="fields.email"
        type="email"
        :label="t('contact.fields.email')"
        :placeholder="t('contact.fields.emailPlaceholder')"
        :error="errorText(errors.email)"
        autocomplete="email"
        required
        @blur="touch('email')"
      />
    </div>
    <FormField
      :id="`${ID_PREFIX}-message`"
      v-model="fields.message"
      multiline
      :label="t('contact.fields.message')"
      :placeholder="t('contact.fields.messagePlaceholder')"
      :error="errorText(errors.message)"
      required
      @blur="touch('message')"
    />
    <input
      v-model="fields.website"
      class="form__trap"
      type="text"
      name="website"
      tabindex="-1"
      autocomplete="off"
      aria-hidden="true"
    />
    <div class="form__footer">
      <AppButton type="submit" :disabled="status === 'sending'">
        {{ status === 'sending' ? t('contact.sending') : t('contact.submit') }}
        <ArrowIcon />
      </AppButton>
      <p v-if="feedback" class="form__feedback" :class="`form__feedback--${status}`" role="status">
        {{ t(feedback) }}
      </p>
    </div>
  </form>
</template>

<style scoped lang="scss">
.form {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.form__row {
  display: grid;
  gap: var(--space-5);

  @include from(md) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.form__trap {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.form__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
}

.form__feedback {
  font-size: var(--font-size-sm);
  color: var(--color-ink-soft);
}

.form__feedback--success {
  color: var(--color-success);
}

.form__feedback--error {
  color: var(--color-danger);
}
</style>
