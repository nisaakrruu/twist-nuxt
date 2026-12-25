<script setup lang="ts">
import type { Address, AddressInput } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Adreslerim | Twist', robots: 'noindex' })

const store = useAddressStore()
const ui = useUiStore()

const modalOpen = ref(false)
const editing = ref<Address | null>(null)
const saving = ref(false)
const formError = ref('')

onMounted(() => store.load())

function openNew(): void {
  editing.value = null
  formError.value = ''
  modalOpen.value = true
}

function openEdit(address: Address): void {
  editing.value = address
  formError.value = ''
  modalOpen.value = true
}

async function onSave(input: AddressInput): Promise<void> {
  saving.value = true
  formError.value = ''
  try {
    if (editing.value) {
      await store.update(editing.value.id, input)
      ui.showToast('Adres güncellendi ✓')
    } else {
      await store.add(input)
      ui.showToast('Adres eklendi ✓')
    }
    modalOpen.value = false
  } catch (error) {
    formError.value = firestoreErrorMessage(error)
  } finally {
    saving.value = false
  }
}

async function onRemove(address: Address): Promise<void> {
  if (!window.confirm(`"${address.title}" adresini silmek istediğinize emin misiniz?`)) return
  try {
    await store.remove(address.id)
    ui.showToast('Adres silindi')
  } catch (error) {
    ui.showToast(firestoreErrorMessage(error))
  }
}
</script>

<template>
  <section>
    <div class="addresses__head">
      <h1 class="page__title">Adreslerim</h1>
      <BaseButton @click="openNew">Yeni Adres Ekle</BaseButton>
    </div>

    <p v-if="store.error" class="addresses__error" role="alert">{{ store.error }}</p>

    <div v-if="store.loading" class="addresses__loading"><Spinner /></div>

    <p v-else-if="!store.error && store.items.length === 0">Kayıtlı adresiniz yok.</p>

    <div v-else class="addresses__list">
      <AddressCard
        v-for="a in store.items"
        :key="a.id"
        :address="a"
        @edit="openEdit(a)"
        @remove="onRemove(a)"
      />
    </div>

    <AppModal :open="modalOpen" :title="editing ? 'Adresi Düzenle' : 'Yeni Adres'" @close="modalOpen = false">
      <AddressForm
        :key="editing?.id ?? 'new'"
        :initial="editing"
        :submitting="saving"
        :error="formError"
        @save="onSave"
        @cancel="modalOpen = false"
      />
    </AppModal>
  </section>
</template>

<style scoped>
.addresses__head { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); flex-wrap: wrap; margin-bottom: var(--space-3); }
.addresses__list { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: var(--space-3); }
.addresses__error { font-size: 13px; color: var(--color-sale); margin-bottom: var(--space-3); }
.addresses__loading { padding: var(--space-4) 0; }
</style>
