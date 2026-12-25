import { FirebaseError } from 'firebase/app'
import { FIREBASE_NOT_CONFIGURED } from '~/utils/authErrors'

const MESSAGES: Record<string, string> = {
  'permission-denied': 'Bu işlem için yetkiniz yok. Firestore güvenlik kurallarını kontrol edin.',
  unavailable: 'Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edin.',
  'not-found': "Firestore veritabanı bulunamadı. Firebase konsolunda Firestore'u oluşturduğunuzdan emin olun.",
  unauthenticated: 'Oturumunuz sona ermiş. Lütfen tekrar giriş yapın.',
}

export function firestoreErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    return MESSAGES[error.code] ?? 'Bir hata oluştu. Lütfen tekrar deneyin.'
  }
  if (error instanceof Error && error.message === FIREBASE_NOT_CONFIGURED) {
    return 'Firebase yapılandırılmamış. .env dosyasındaki NUXT_PUBLIC_FIREBASE_* değerlerini doldurun.'
  }
  return 'Bir hata oluştu. Lütfen tekrar deneyin.'
}
