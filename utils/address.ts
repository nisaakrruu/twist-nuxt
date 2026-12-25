import type { Address } from '~/types'

// Firestore belgesini güvenli şekilde Address tipine çevirir (eksik alanlar boş string olur)
export function toAddress(id: string, data: Record<string, unknown>): Address {
  const text = (key: string): string => {
    const value = data[key]
    return typeof value === 'string' ? value : ''
  }

  return {
    id,
    title: text('title'),
    fullName: text('fullName'),
    phone: text('phone'),
    city: text('city'),
    district: text('district'),
    line: text('line'),
    zipCode: text('zipCode'),
  }
}
