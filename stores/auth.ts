import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getApps } from 'firebase/app'
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import type { User } from '~/types'

function toUser(fb: FirebaseUser): User {
  return { uid: fb.uid, email: fb.email ?? '', displayName: fb.displayName ?? '' }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const ready = ref(false)

  // Firebase oturum durumunu ilk kez bildirene kadar bekleyen söz (middleware kullanır)
  let markReady: () => void = () => {}
  const readyPromise = new Promise<void>((resolve) => {
    markReady = resolve
  })

  let started = false

  function isConfigured(): boolean {
    return getApps().length > 0
  }

  function whenReady(): Promise<void> {
    return readyPromise
  }

  // Sadece tarayıcıda, Firebase başlatıldıktan sonra çağrılır (plugins/firebase.client.ts)
  function init(): void {
    if (started) return
    started = true

    if (!isConfigured()) {
      ready.value = true
      markReady()
      return
    }

    onAuthStateChanged(getAuth(), (fbUser) => {
      user.value = fbUser ? toUser(fbUser) : null
      ready.value = true
      markReady()
    })
  }

  function requireAuth() {
    if (!isConfigured()) throw new Error(FIREBASE_NOT_CONFIGURED)
    return getAuth()
  }

  async function login(email: string, password: string): Promise<void> {
    const credential = await signInWithEmailAndPassword(requireAuth(), email.trim(), password)
    user.value = toUser(credential.user)
  }

  async function register(name: string, email: string, password: string): Promise<void> {
    const credential = await createUserWithEmailAndPassword(requireAuth(), email.trim(), password)
    await updateProfile(credential.user, { displayName: name.trim() })
    user.value = toUser(credential.user)

    // Profil belgesini Firestore'a yaz. Firestore henüz hazır değilse kayıt yine de başarılı sayılır.
    try {
      await setDoc(doc(firestoreDb(), 'users', credential.user.uid), {
        displayName: name.trim(),
        email: credential.user.email ?? '',
        phone: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    } catch (error) {
      console.warn('[Twist] Profil belgesi oluşturulamadı:', error)
    }
  }

  async function updateName(name: string): Promise<void> {
    const current = requireAuth().currentUser
    if (!current) throw new Error('Oturum bulunamadı.')
    await updateProfile(current, { displayName: name.trim() })
    user.value = toUser(current)
  }

  async function logout(): Promise<void> {
    await signOut(requireAuth())
    user.value = null
  }

  async function resetPassword(email: string): Promise<void> {
    await sendPasswordResetEmail(requireAuth(), email.trim())
  }

  return { user, ready, whenReady, init, login, register, updateName, logout, resetPassword }
})
