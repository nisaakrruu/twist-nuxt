import { reactive } from 'vue'
import type { Rule } from '~/utils/validators'

// Alan adlarına göre kuralları verirsin, değerleri, hataları ve doğrulama fonksiyonlarını geri alırsın.
export function useFormValidation<K extends string>(fields: Record<K, Rule[]>) {
  const keys = Object.keys(fields) as K[]

  // İçeride düz bir string sözlüğü kullanıyoruz, dışarıya alan adlarına göre tipli veriyoruz
  const state = reactive<Record<string, string>>(Object.fromEntries(keys.map((k) => [k, ''])))
  const errorState = reactive<Record<string, string>>(Object.fromEntries(keys.map((k) => [k, ''])))

  function validateField(key: K): boolean {
    for (const rule of fields[key]) {
      const message = rule(state[key] ?? '', state)
      if (message) {
        errorState[key] = message
        return false
      }
    }
    errorState[key] = ''
    return true
  }

  function validateAll(): boolean {
    // map kullanıyoruz ki ilk hatada durmasın, bütün alanların hatası görünsün
    return keys.map((k) => validateField(k)).every(Boolean)
  }

  return {
    values: state as Record<K, string>,
    errors: errorState as Record<K, string>,
    validateField,
    validateAll,
  }
}
