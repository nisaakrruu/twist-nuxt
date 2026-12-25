<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Profilim | Twist', robots: 'noindex' })

const { user, logout } = useAuth()
const ui = useUiStore()
const profile = useProfile()

const { values, errors, validateField, validateAll } = useFormValidation({
  name: [ruleRequired('Ad soyad zorunlu.'), ruleMinLength(2)],
  phone: [ruleUnlessEmpty(rulePhone())],
})

const saving = ref(false)
const formError = ref('')

onMounted(async () => {
  await profile.load()
  values.name = profile.data.value?.displayName ?? user.value?.displayName ?? ''
  values.phone = profile.data.value?.phone ?? ''
})

async function submit(): Promise<void> {
  formError.value = ''
  if (!validateAll()) return

  saving.value = true
  try {
    await profile.save({ displayName: values.name, phone: values.phone })
    ui.showToast('Profil güncellendi ✓')
  } catch (error) {
    formError.value = firestoreErrorMessage(error)
  } finally {
    saving.value = false
  }
}

async function onLogout(): Promise<void> {
  await logout()
  ui.showToast('Çıkış yapıldı')
  await navigateTo('/')
}
</script>

<template>
  <section class="profile">
    <h1 class="page__title">Profilim</h1>

    <p v-if="profile.error.value" class="profile__error" role="alert">{{ profile.error.value }}</p>

    <div v-if="profile.loading.value" class="profile__loading"><Spinner /></div>

    <form v-else class="profile__form" novalidate @submit.prevent="submit">
      <FormField v-model="values.name" label="Ad Soyad" autocomplete="name" :error="errors.name" @blur="validateField('name')" />

      <div class="profile__email">
        <p class="profile__label">E-posta</p>
        <p>{{ user?.email }}</p>
      </div>

      <FormField v-model="values.phone" label="Telefon (isteğe bağlı)" type="tel" autocomplete="tel" :error="errors.phone" @blur="validateField('phone')" />

      <p v-if="formError" class="profile__error" role="alert">{{ formError }}</p>

      <div class="profile__actions">
        <BaseButton type="submit" :disabled="saving">{{ saving ? 'Kaydediliyor...' : 'Kaydet' }}</BaseButton>
        <BaseButton variant="outline" @click="onLogout">Çıkış Yap</BaseButton>
      </div>
    </form>
  </section>
</template>

<style scoped>
.profile { max-width: 480px; }
.profile__form { display: flex; flex-direction: column; gap: var(--space-3); }
.profile__label { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: var(--space-1); }
.profile__email { font-size: 14px; }
.profile__error { font-size: 13px; color: var(--color-sale); margin-bottom: var(--space-3); }
.profile__actions { display: flex; gap: var(--space-2); }
.profile__loading { padding: var(--space-4) 0; }
</style>
