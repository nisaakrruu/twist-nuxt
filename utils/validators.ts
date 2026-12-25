// Form doğrulama kuralları. Her kural hata mesajı döndürür, geçerliyse null döndürür.
export type Rule = (value: string, values: Record<string, string>) => string | null

export const ZIP_PATTERN = /^\d{5}$/

export function ruleRequired(message = 'Bu alan zorunlu.'): Rule {
  return (value) => (value.trim() ? null : message)
}

export function ruleEmail(message = 'Geçerli bir e-posta adresi girin.'): Rule {
  return (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? null : message)
}

export function ruleMinLength(min: number, message?: string): Rule {
  return (value) => (value.length >= min ? null : (message ?? `En az ${min} karakter olmalı.`))
}

// Başka bir alanla aynı olmalı (şifre tekrarı gibi)
export function ruleSameAs(field: string, message = 'Değerler eşleşmiyor.'): Rule {
  return (value, values) => (value === values[field] ? null : message)
}

// Telefon: sadece rakam, boşluk, + ( ) - karakterleri olabilir ve en az 10, en çok 13 rakam içermeli
export function rulePhone(message = 'Geçerli bir telefon numarası girin.'): Rule {
  return (value) => {
    const text = value.trim()
    const digits = text.replace(/\D/g, '').length
    return /^[0-9+\s()-]+$/.test(text) && digits >= 10 && digits <= 13 ? null : message
  }
}

export function rulePattern(pattern: RegExp, message: string): Rule {
  return (value) => (pattern.test(value.trim()) ? null : message)
}

// Alan boşsa kontrol etme, doluysa verilen kuralı uygula (isteğe bağlı alanlar için)
export function ruleUnlessEmpty(rule: Rule): Rule {
  return (value, values) => (value.trim() === '' ? null : rule(value, values))
}
