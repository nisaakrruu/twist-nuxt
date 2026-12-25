<script setup lang="ts">
import type { AddressInput } from '~/types'

interface Props {
  initial?: AddressInput | null
  submitting?: boolean
  error?: string
}

const props = withDefaults(defineProps<Props>(), {
  initial: null,
  submitting: false,
  error: '',
})

const emit = defineEmits<{
  save: [address: AddressInput]
  cancel: []
}>()

const { values, errors, validateField, validateAll } = useFormValidation({
  title: [ruleRequired('Adres başlığı zorunlu.')],
  fullName: [ruleRequired('Ad soyad zorunlu.'), ruleMinLength(2)],
  phone: [ruleRequired('Telefon zorunlu.'), rulePhone()],
  city: [ruleRequired('İl zorunlu.')],
  district: [ruleRequired('İlçe zorunlu.')],
  line: [ruleRequired('Adres zorunlu.'), ruleMinLength(10, 'Adres en az 10 karakter olmalı.')],
  zipCode: [ruleRequired('Posta kodu zorunlu.'), rulePattern(ZIP_PATTERN, 'Posta kodu 5 haneli olmalı.')],
})

// Düzenleme açıldıysa mevcut adresi forma doldur
watch(
  () => props.initial,
  (address) => {
    values.title = address?.title ?? ''
    values.fullName = address?.fullName ?? ''
    values.phone = address?.phone ?? ''
    values.city = address?.city ?? ''
    values.district = address?.district ?? ''
    values.line = address?.line ?? ''
    values.zipCode = address?.zipCode ?? ''
  },
  { immediate: true },
)

function submit(): void {
  if (!validateAll()) return
  emit('save', {
    title: values.title.trim(),
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    city: values.city.trim(),
    district: values.district.trim(),
    line: values.line.trim(),
    zipCode: values.zipCode.trim(),
  })
}
</script>

<template>
  <form class="address-form" novalidate @submit.prevent="submit">
    <FormField v-model="values.title" label="Adres Başlığı" placeholder="Ev, İş..." :error="errors.title" @blur="validateField('title')" />
    <FormField v-model="values.fullName" label="Ad Soyad" autocomplete="name" :error="errors.fullName" @blur="validateField('fullName')" />
    <FormField v-model="values.phone" label="Telefon" type="tel" autocomplete="tel" :error="errors.phone" @blur="validateField('phone')" />
    <div class="address-form__row">
      <FormField v-model="values.city" label="İl" :error="errors.city" @blur="validateField('city')" />
      <FormField v-model="values.district" label="İlçe" :error="errors.district" @blur="validateField('district')" />
    </div>
    <FormField v-model="values.line" label="Açık Adres" autocomplete="street-address" :error="errors.line" @blur="validateField('line')" />
    <FormField v-model="values.zipCode" label="Posta Kodu" autocomplete="postal-code" :error="errors.zipCode" @blur="validateField('zipCode')" />

    <p v-if="error" class="address-form__error" role="alert">{{ error }}</p>

    <div class="address-form__actions">
      <BaseButton variant="outline" @click="emit('cancel')">Vazgeç</BaseButton>
      <BaseButton type="submit" :disabled="submitting">{{ submitting ? 'Kaydediliyor...' : 'Kaydet' }}</BaseButton>
    </div>
  </form>
</template>

<style scoped>
.address-form { display: flex; flex-direction: column; gap: var(--space-3); }
.address-form__row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3); }
.address-form__error { font-size: 13px; color: var(--color-sale); }
.address-form__actions { display: flex; justify-content: flex-end; gap: var(--space-2); }
</style>
