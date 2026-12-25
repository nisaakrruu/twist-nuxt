import { getApps } from 'firebase/app'
import { getFirestore, type Firestore } from 'firebase/firestore'
import { FIREBASE_NOT_CONFIGURED } from '~/utils/authErrors'

// Firebase başlatılmadıysa (.env boşsa) anlamlı bir hata fırlatır
export function firestoreDb(): Firestore {
  if (getApps().length === 0) throw new Error(FIREBASE_NOT_CONFIGURED)
  return getFirestore()
}
