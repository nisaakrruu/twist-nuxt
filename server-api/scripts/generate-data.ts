import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Banner, Brand, Campaign, Category, Product } from '../../types'

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')
mkdirSync(outDir, { recursive: true })

// Aynı çıktıyı her seferinde üretmek için tohumlu rastgele sayı üreteci
function createRandom(seed: number): () => number {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const random = createRandom(42)
const between = (min: number, max: number): number => min + random() * (max - min)

function shade(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16)
  const clamp = (v: number): number => Math.max(0, Math.min(255, v + amount))
  const r = clamp(n >> 16)
  const g = clamp((n >> 8) & 255)
  const b = clamp(n & 255)
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)
}

function slugify(text: string): string {
  const map: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' }
  return text
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşü]/g, (ch) => map[ch] ?? ch)
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const priceLike = (value: number): number => Number((Math.round(value / 10) * 10 - 0.01).toFixed(2))

const LETTER = ['XS', 'S', 'M', 'L', 'XL']
const NUMERIC = ['34', '36', '38', '40', '42', '44']
const ONE = ['Tek Ebat']

const colors = [
  { name: 'Ekru', hex: '#e9e1d3' },
  { name: 'Bej', hex: '#d9cfc4' },
  { name: 'Taş', hex: '#b8b0a6' },
  { name: 'Kahve', hex: '#6b5d52' },
  { name: 'Siyah', hex: '#2a2a2a' },
  { name: 'Antrasit', hex: '#4a4a4f' },
  { name: 'Lacivert', hex: '#2b3655' },
  { name: 'Mavi', hex: '#9fb0c0' },
  { name: 'Yeşil', hex: '#6f8a75' },
  { name: 'Bordo', hex: '#7d2e3c' },
  { name: 'Pudra', hex: '#e8d5cf' },
  { name: 'Kırmızı', hex: '#b3202f' },
]

interface CategoryTemplate {
  name: string
  names: string[]
  price: [number, number]
  sizes: string[]
}

const categoryTemplates: CategoryTemplate[] = [
  { name: 'Elbise', names: ['Saten Midi Elbise', 'Kruvaze Elbise', 'Fırfırlı Mini Elbise', 'Kemerli Gömlek Elbise', 'Örme Kalem Elbise', 'Drapeli Abiye Elbise'], price: [899, 2499], sizes: NUMERIC },
  { name: 'Triko & Kazak', names: ['Oversize Triko Kazak', 'Fitilli Triko Hırka', 'Boğazlı Kazak', 'V Yaka Triko', 'Kısa Triko Bolero', 'Desenli Triko Kazak'], price: [799, 1899], sizes: LETTER },
  { name: 'Etek', names: ['Yüksek Bel Mini Etek', 'Pileli Midi Etek', 'Saten Maxi Etek', 'Kalem Etek', 'Deri Görünümlü Etek', 'Kloş Etek'], price: [599, 1499], sizes: NUMERIC },
  { name: 'Pantolon', names: ['Geniş Paça Pantolon', 'Kumaş Pantolon', 'Cepli Kargo Pantolon', 'Yüksek Bel Pantolon', 'Pileli Pantolon', 'Jogger Pantolon'], price: [799, 1799], sizes: NUMERIC },
  { name: 'Jean', names: ['Geniş Paça Jean', 'Straight Fit Jean', 'Yüksek Bel Skinny Jean', 'Mom Fit Jean', 'Wide Leg Jean', 'Bootcut Jean'], price: [899, 1999], sizes: NUMERIC },
  { name: 'Ceket', names: ['Deri Görünümlü Ceket', 'Blazer Ceket', 'Oversize Blazer', 'Kısa Denim Ceket', 'Tüvit Ceket', 'Bomber Ceket'], price: [1499, 3499], sizes: LETTER },
  { name: 'Dış Giyim', names: ['Kapüşonlu Şişme Mont', 'Kemer Detaylı Trençkot', 'Yün Karışımlı Kaban', 'Uzun Parka', 'Peluş Ceket', 'Kapitone Yelek'], price: [1999, 4999], sizes: LETTER },
  { name: 'Tişört', names: ['Slogan Baskılı Tişört', 'Basic Tişört', 'Crop Tişört', 'Bisiklet Yaka Tişört', 'Oversize Tişört', 'Çizgili Tişört'], price: [349, 799], sizes: LETTER },
  { name: 'Gömlek', names: ['Düz Renk Gömlek', 'Poplin Gömlek', 'Oversize Gömlek', 'Saten Gömlek', 'Çizgili Gömlek', 'Kısa Kollu Gömlek'], price: [599, 1299], sizes: LETTER },
  { name: 'Çanta', names: ['Omuz Çantası', 'Mini Çapraz Çanta', 'Tote Çanta', 'Baget Çanta', 'Sırt Çantası', 'Clutch Çanta'], price: [799, 2299], sizes: ONE },
]

const categories: Category[] = categoryTemplates.map((c, i) => ({
  id: i + 1,
  slug: slugify(c.name),
  name: c.name,
  productCount: 0,
}))

const brands: Brand[] = [
  { name: 'Twist Basic', description: 'Her gün giyilebilen sade parçalar.' },
  { name: 'Twist Up', description: 'Genç ve enerjik koleksiyon.' },
  { name: 'Twist Denim', description: 'Jean ve denim koleksiyonu.' },
  { name: 'Twist Studio', description: 'Modern kesimler ve özel tasarımlar.' },
  { name: 'Twist Active', description: 'Rahat ve spor çizgili parçalar.' },
  { name: 'Nora Atelier', description: 'Zarif ve şık günlük giyim.' },
  { name: 'Mira & Co', description: 'Doğal kumaşlı koleksiyon.' },
  { name: 'Lume', description: 'Aksesuar ve çanta koleksiyonu.' },
].map((b, i) => ({ id: i + 1, slug: slugify(b.name), ...b }))

const campaigns: Campaign[] = [
  { id: 1, slug: 'sweet-november', title: 'Sweet November', subtitle: 'Kasım fırsatları', description: 'Seçili ürünlerde kasım indirimi.', color: '#e8d5cf' },
  { id: 2, slug: 'yeni-sezon', title: 'Yeni Sezon', subtitle: 'Sonbahar / Kış', description: 'Yeni sezon ürünlerini keşfet.', color: '#d9d2c5' },
  { id: 3, slug: 'sezon-sonu', title: 'Sezon Sonu', subtitle: 'Büyük indirim', description: 'Yüzde 25 ve üzeri indirimli ürünler.', color: '#c5cfd6' },
  { id: 4, slug: 'denim-gunleri', title: 'Denim Günleri', subtitle: 'Jean koleksiyonu', description: 'Jean ürünlerinde özel seçki.', color: '#b9c6d3' },
]

const banners: Banner[] = [
  { id: 1, title: 'SWEET NOVEMBER', subtitle: 'Kasım fırsatları', color: '#e8d5cf', link: '/campaign/sweet-november', placement: 'hero' },
  { id: 2, title: 'YENİ SEZON', subtitle: 'Sonbahar / Kış', color: '#d9d2c5', link: '/campaign/yeni-sezon', placement: 'hero' },
  { id: 3, title: 'URBAN LEATHER', subtitle: '', color: '#cbbfb3', link: '/category/ceket', placement: 'trend' },
  { id: 4, title: 'TOTAL LOOK', subtitle: '', color: '#d8d0c8', link: '/category/elbise', placement: 'trend' },
  { id: 5, title: 'DENIM', subtitle: '', color: '#b9c6d3', link: '/campaign/denim-gunleri', placement: 'trend' },
]

const PER_CATEGORY = 12
const products: Product[] = []
let nextId = 1

categoryTemplates.forEach((template, catIndex) => {
  const category = categories[catIndex]
  if (!category) return
  for (let i = 0; i < PER_CATEGORY; i++) {
    const id = nextId++
    const baseName = template.names[i % template.names.length] ?? template.name
    const color = colors[(i * 5 + catIndex * 3) % colors.length] ?? colors[0]!
    const brand = brands[(id * 5 + catIndex) % brands.length] ?? brands[0]!
    const price = priceLike(between(template.price[0], template.price[1]))
    const onSale = random() < 0.3
    const oldPrice = onSale ? priceLike(price * between(1.15, 1.45)) : null
    const discount = oldPrice ? (oldPrice - price) / oldPrice : 0
    const isNew = random() < 0.35

    const campaignSlugs: string[] = []
    if (onSale) campaignSlugs.push('sweet-november')
    if (isNew) campaignSlugs.push('yeni-sezon')
    if (discount >= 0.25) campaignSlugs.push('sezon-sonu')
    if (category.slug === 'jean') campaignSlugs.push('denim-gunleri')

    products.push({
      id,
      slug: `${slugify(baseName)}-${slugify(color.name)}-${id}`,
      name: baseName,
      description: `${baseName}, ${color.name.toLocaleLowerCase('tr')} renkte, ${brand.name} koleksiyonundan. Rahat kalıbı ve kaliteli kumaşıyla günlük kullanıma uygundur.`,
      categorySlug: category.slug,
      brandSlug: brand.slug,
      price,
      oldPrice,
      color: color.hex,
      colorName: color.name,
      gallery: [color.hex, shade(color.hex, -14), shade(color.hex, 12)],
      sizes: template.sizes,
      rating: Number(between(3.5, 5).toFixed(1)),
      reviewCount: Math.floor(random() * 400),
      isNew,
      campaignSlugs,
    })
  }
})

for (const category of categories) {
  category.productCount = products.filter((p) => p.categorySlug === category.slug).length
}

const files: Record<string, unknown> = {
  'categories.json': categories,
  'brands.json': brands,
  'campaigns.json': campaigns,
  'banners.json': banners,
  'products.json': products,
}

for (const [file, content] of Object.entries(files)) {
  writeFileSync(join(outDir, file), JSON.stringify(content, null, 2), 'utf-8')
}

console.log(`Üretildi: ${products.length} ürün, ${categories.length} kategori, ${brands.length} marka, ${campaigns.length} kampanya, ${banners.length} banner`)
