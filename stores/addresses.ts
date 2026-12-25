import { defineStore } from 'pinia'
import { ref } from 'vue'
import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from 'firebase/firestore'
import type { Address, AddressInput } from '~/types'

export const useAddressStore = defineStore('addresses', () => {
  const items = ref<Address[]>([])
  const loading = ref(false)
  const error = ref('')
  // Listenin hangi kullanıcıya ait olduğu (kullanıcı değişirse eski liste silinir)
  let ownerUid = ''

  function currentUid(): string {
    const uid = useAuthStore().user?.uid
    if (!uid) throw new Error('Oturum bulunamadı.')
    return uid
  }

  async function load(): Promise<void> {
    const uid = currentUid()
    if (ownerUid !== uid) {
      items.value = []
      ownerUid = uid
    }

    loading.value = true
    error.value = ''
    try {
      const snapshot = await getDocs(
        query(collection(firestoreDb(), 'addresses'), where('userId', '==', uid)),
      )
      // Eskiden yeniye sırala (sorguda orderBy kullanmıyoruz, ek indeks gerekmesin)
      const docs = [...snapshot.docs].sort(
        (a, b) => Number(a.data().createdAt ?? 0) - Number(b.data().createdAt ?? 0),
      )
      items.value = docs.map((d) => toAddress(d.id, d.data()))
    } catch (e) {
      error.value = firestoreErrorMessage(e)
    } finally {
      loading.value = false
    }
  }

  async function add(input: AddressInput): Promise<void> {
    const uid = currentUid()
    const ref = await addDoc(collection(firestoreDb(), 'addresses'), {
      ...input,
      userId: uid,
      createdAt: Date.now(),
    })
    items.value.push({ id: ref.id, ...input })
  }

  async function update(id: string, input: AddressInput): Promise<void> {
    await updateDoc(doc(firestoreDb(), 'addresses', id), { ...input })
    items.value = items.value.map((a) => (a.id === id ? { id, ...input } : a))
  }

  async function remove(id: string): Promise<void> {
    await deleteDoc(doc(firestoreDb(), 'addresses', id))
    items.value = items.value.filter((a) => a.id !== id)
  }

  return { items, loading, error, load, add, update, remove }
})
