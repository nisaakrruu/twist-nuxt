<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Şifremi Unuttum | Twist', robots: 'noindex' })

const { resetPassword } = useAuth()

const { values, errors, validateField, validateAll } = useFormValidation({
  email: [ruleRequired('E-posta adresi zorunlu.'), ruleEmail()],
})

const submitting = ref(false)
const formError = ref('')
const sent = ref(false)

async function submit(): Promise<void> {
  formError.value = ''
  if (!validateAll()) return

  submitting.value = true
  try {
    await resetPassword(values.email)
    sent.value = true
  } catch (error) {
    formError.value = authErrorMessage(error)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="auth-form" novalidate @submit.prevent="submit">
    <h1 class="auth-form__title">Şifremi Unuttum</h1>

    <p v-if="sent" class="auth-form__success" role="status">
      Bu e-posta adresi kayıtlıysa şifre sıfırlama bağlantısı gönderildi. Gelen kutunuzu kontrol edin.
    </p>

    <template v-else>
      <p class="auth-form__hint">Hesabınıza ait e-posta adresini girin, size bir sıfırlama bağlantısı gönderelim.</p>

      <FormField
        v-model="values.email"
        label="E-posta"
        type="email"
        autocomplete="email"
        :error="errors.email"
        @blur="validateField('email')"
      />

      <p v-if="formError" class="auth-form__error" role="alert">{{ formError }}</p>

      <BaseButton type="submit" size="lg" :disabled="submitting">
        {{ submitting ? 'Gönderiliyor...' : 'Bağlantı Gönder' }}
      </BaseButton>
    </template>

    <div class="auth-form__links">
      <NuxtLink to="/login">Girişe dön</NuxtLink>
    </div>
  </form>
</template>
