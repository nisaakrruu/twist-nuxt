// Girişten sonra yönlendirilecek adres sadece sitenin kendi içinden olabilir (açık yönlendirme açığını önler)
export function safeRedirect(value: unknown, fallback = '/'): string {
  if (typeof value !== 'string') return fallback
  const isLocalPath = value.startsWith('/') && !value.startsWith('//') && !value.includes('\\')
  return isLocalPath ? value : fallback
}
