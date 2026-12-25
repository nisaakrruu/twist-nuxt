import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import type { UserProfile } from '~/types'

// Firestore'daki users/{uid} belgesini okur ve günceller
export function useProfile() {
  const auth = useAuthStore()
  const data = ref<UserProfile | null>(null)
  const loading = ref(false)
  const error = ref('')

  async function load(): Promise<void> {
    const current = auth.user
    if (!current) return

    loading.value = true
    error.value = ''
    try {
      const snapshot = await getDoc(doc(firestoreDb(), 'users', current.uid))
      const stored = snapshot.data()
      data.value = {
        displayName: typeof stored?.displayName === 'string' ? stored.displayName : current.displayName,
        email: current.email,
        phone: typeof stored?.phone === 'string' ? stored.phone : '',
      }
    } catch (e) {
      error.value = firestoreErrorMessage(e)
    } finally {
      loading.value = false
    }
  }

  async function save(input: { displayName: string; phone: string }): Promise<void> {
    const current = auth.user
    if (!current) return

    await auth.updateName(input.displayName)
    await setDoc(
      doc(firestoreDb(), 'users', current.uid),
      {
        displayName: input.displayName.trim(),
        email: current.email,
        phone: input.phone.trim(),
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    )
    data.value = { displayName: input.displayName.trim(), email: current.email, phone: input.phone.trim() }
  }

  return { data, loading, error, load, save }
}
