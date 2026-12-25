<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Giriş Yap | Twist', robots: 'noindex' })

const route = useRoute()
const { login } = useAuth()
const ui = useUiStore()

const { values, errors, validateField, validateAll } = useFormValidation({
  email: [ruleRequired('E-posta adresi zorunlu.'), ruleEmail()],
  password: [ruleRequired('Şifre zorunlu.')],
})

const submitting = ref(false)
const formError = ref('')

async function submit(): Promise<void> {
  formError.value = ''
  if (!validateAll()) return

  submitting.value = true
  try {
    await login(values.email, values.password)
    ui.showToast('Giriş yapıldı')
    await navigateTo(safeRedirect(route.query.redirect))
  } catch (error) {
    formError.value = authErrorMessage(error)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="auth-form" novalidate @submit.prevent="submit">
    <h1 class="auth-form__title">Giriş Yap</h1>

    <FormField
      v-model="values.email"
      label="E-posta"
      type="email"
      autocomplete="email"
      :error="errors.email"
      @blur="validateField('email')"
    />
    <FormField
      v-model="values.password"
      label="Şifre"
      type="password"
      autocomplete="current-password"
      :error="errors.password"
      @blur="validateField('password')"
    />

    <p v-if="formError" class="auth-form__error" role="alert">{{ formError }}</p>

    <BaseButton type="submit" size="lg" :disabled="submitting">
      {{ submitting ? 'Giriş yapılıyor...' : 'Giriş Yap' }}
    </BaseButton>

    <div class="auth-form__links">
      <NuxtLink to="/forgot-password">Şifremi unuttum</NuxtLink>
      <NuxtLink to="/register">Hesap oluştur</NuxtLink>
    </div>
  </form>
</template>
