<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Kayıt Ol | Twist', robots: 'noindex' })

const route = useRoute()
const { register } = useAuth()
const ui = useUiStore()

const { values, errors, validateField, validateAll } = useFormValidation({
  name: [ruleRequired('Ad soyad zorunlu.'), ruleMinLength(2)],
  email: [ruleRequired('E-posta adresi zorunlu.'), ruleEmail()],
  password: [ruleRequired('Şifre zorunlu.'), ruleMinLength(6, 'Şifre en az 6 karakter olmalı.')],
  confirm: [ruleRequired('Şifre tekrarı zorunlu.'), ruleSameAs('password', 'Şifreler eşleşmiyor.')],
})

const submitting = ref(false)
const formError = ref('')

async function submit(): Promise<void> {
  formError.value = ''
  if (!validateAll()) return

  submitting.value = true
  try {
    await register(values.name, values.email, values.password)
    ui.showToast('Hesabınız oluşturuldu')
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
    <h1 class="auth-form__title">Kayıt Ol</h1>

    <FormField
      v-model="values.name"
      label="Ad Soyad"
      autocomplete="name"
      :error="errors.name"
      @blur="validateField('name')"
    />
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
      autocomplete="new-password"
      :error="errors.password"
      @blur="validateField('password')"
    />
    <FormField
      v-model="values.confirm"
      label="Şifre (Tekrar)"
      type="password"
      autocomplete="new-password"
      :error="errors.confirm"
      @blur="validateField('confirm')"
    />

    <p v-if="formError" class="auth-form__error" role="alert">{{ formError }}</p>

    <BaseButton type="submit" size="lg" :disabled="submitting">
      {{ submitting ? 'Hesap oluşturuluyor...' : 'Kayıt Ol' }}
    </BaseButton>

    <div class="auth-form__links">
      <NuxtLink to="/login">Zaten hesabım var</NuxtLink>
    </div>
  </form>
</template>
