import { FirebaseError } from 'firebase/app'

const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/user-not-found': 'E-posta veya şifre hatalı.',
  'auth/wrong-password': 'E-posta veya şifre hatalı.',
  'auth/invalid-email': 'Geçerli bir e-posta adresi girin.',
  'auth/email-already-in-use': 'Bu e-posta adresi zaten kayıtlı.',
  'auth/weak-password': 'Şifre en az 6 karakter olmalı.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyin.',
  'auth/network-request-failed': 'İnternet bağlantınızı kontrol edin.',
  'auth/operation-not-allowed': 'E-posta/şifre girişi Firebase konsolunda etkinleştirilmemiş.',
}

export const FIREBASE_NOT_CONFIGURED = 'FIREBASE_NOT_CONFIGURED'

// Firebase hata kodunu kullanıcıya gösterilecek Türkçe mesaja çevirir
export function authErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    return MESSAGES[error.code] ?? 'Bir hata oluştu. Lütfen tekrar deneyin.'
  }
  if (error instanceof Error && error.message === FIREBASE_NOT_CONFIGURED) {
    return 'Firebase yapılandırılmamış. .env dosyasındaki NUXT_PUBLIC_FIREBASE_* değerlerini doldurun.'
  }
  return 'Bir hata oluştu. Lütfen tekrar deneyin.'
}
