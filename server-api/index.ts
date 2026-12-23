import express, { type NextFunction, type Request, type Response } from 'express'
import cors from 'cors'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  ApiErrorBody,
  ApiPaginated,
  ApiSuccess,
  Banner,
  Brand,
  Campaign,
  Category,
  Product,
  ProductFilters,
  ProductQuery,
  ProductSort,
} from '../types'

const PORT = Number(process.env.API_PORT ?? 3001)
const dataDir = join(dirname(fileURLToPath(import.meta.url)), 'data')

function loadJson<T>(file: string): T {
  return JSON.parse(readFileSync(join(dataDir, file), 'utf-8')) as T
}

const products = loadJson<Product[]>('products.json')
const categories = loadJson<Category[]>('categories.json')
const brands = loadJson<Brand[]>('brands.json')
const campaigns = loadJson<Campaign[]>('campaigns.json')
const banners = loadJson<Banner[]>('banners.json')

const SORTS: ProductSort[] = ['newest', 'price-asc', 'price-desc', 'rating', 'discount']
const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', '34', '36', '38', '40', '42', '44', 'Tek Ebat']

// ---------- Yardımcı fonksiyonlar ----------

const lower = (text: string): string => text.toLocaleLowerCase('tr')

function str(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined
}

function num(value: unknown): number | undefined {
  const text = str(value)
  if (text === undefined) return undefined
  const n = Number(text)
  return Number.isFinite(n) ? n : undefined
}

function sendOk<T>(res: Response, data: T): void {
  const body: ApiSuccess<T> = { success: true, data }
  res.json(body)
}

function sendPage<T>(res: Response, data: T[], page: number, limit: number, total: number): void {
  const body: ApiPaginated<T> = {
    success: true,
    data,
    meta: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  }
  res.json(body)
}

function sendError(res: Response, status: number, code: string, message: string): void {
  const body: ApiErrorBody = { success: false, error: { code, message } }
  res.status(status).json(body)
}

const discountRate = (p: Product): number => (p.oldPrice ? (p.oldPrice - p.price) / p.oldPrice : 0)

// ---------- Ürün sorgusu (hem /products hem /search kullanır) ----------

type ParsedQuery = { ok: true; query: ProductQuery } | { ok: false; code: string; message: string }

function parseProductQuery(raw: Request['query']): ParsedQuery {
  const sortText = str(raw.sort)
  if (sortText !== undefined && !SORTS.includes(sortText as ProductSort)) {
    return { ok: false, code: 'INVALID_SORT', message: `sort şunlardan biri olmalı: ${SORTS.join(', ')}` }
  }

  const minPrice = num(raw.minPrice)
  const maxPrice = num(raw.maxPrice)
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    return { ok: false, code: 'INVALID_PRICE_RANGE', message: 'minPrice, maxPrice değerinden büyük olamaz.' }
  }

  const page = num(raw.page)
  const limit = num(raw.limit)
  if ((page !== undefined && page < 1) || (limit !== undefined && limit < 1)) {
    return { ok: false, code: 'INVALID_PAGINATION', message: 'page ve limit en az 1 olmalı.' }
  }

  return {
    ok: true,
    query: {
      q: str(raw.q),
      category: str(raw.category),
      brand: str(raw.brand),
      campaign: str(raw.campaign),
      size: str(raw.size),
      minPrice,
      maxPrice,
      sale: str(raw.sale) === 'true' ? true : undefined,
      sort: sortText as ProductSort | undefined,
      page: page !== undefined ? Math.floor(page) : undefined,
      limit: limit !== undefined ? Math.floor(limit) : undefined,
    },
  }
}

function runProductQuery(query: ProductQuery): { items: Product[]; page: number; limit: number; total: number } {
  const text = query.q ? lower(query.q) : undefined

  let result = products.filter((p) => {
    if (text && !lower(p.name).includes(text) && !lower(p.colorName).includes(text)) {
      const category = categories.find((c) => c.slug === p.categorySlug)
      if (!category || !lower(category.name).includes(text)) return false
    }
    if (query.category && p.categorySlug !== query.category) return false
    if (query.brand && p.brandSlug !== query.brand) return false
    if (query.campaign && !p.campaignSlugs.includes(query.campaign)) return false
    if (query.size && !p.sizes.includes(query.size)) return false
    if (query.minPrice !== undefined && p.price < query.minPrice) return false
    if (query.maxPrice !== undefined && p.price > query.maxPrice) return false
    if (query.sale && p.oldPrice === null) return false
    return true
  })

  switch (query.sort) {
    case 'price-asc':
      result = [...result].sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      result = [...result].sort((a, b) => b.price - a.price)
      break
    case 'rating':
      result = [...result].sort((a, b) => b.rating - a.rating)
      break
    case 'discount':
      result = [...result].sort((a, b) => discountRate(b) - discountRate(a))
      break
    case 'newest':
      result = [...result].sort((a, b) => b.id - a.id)
      break
    default:
      break
  }

  const limit = Math.min(48, query.limit ?? 12)
  const total = result.length
  const lastPage = Math.max(1, Math.ceil(total / limit))
  const page = Math.min(query.page ?? 1, lastPage)
  const start = (page - 1) * limit
  return { items: result.slice(start, start + limit), page, limit, total }
}

// ---------- Uygulama ----------

const app = express()

app.use(
  cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  }),
)

// 1. Sağlık kontrolü
app.get('/api/health', (_req, res) => {
  sendOk(res, { status: 'ok', products: products.length })
})

// 2. Ürün listesi (filtre, sıralama, sayfalama)
app.get('/api/products', (req, res) => {
  const parsed = parseProductQuery(req.query)
  if (!parsed.ok) return sendError(res, 400, parsed.code, parsed.message)
  const { items, page, limit, total } = runProductQuery(parsed.query)
  sendPage(res, items, page, limit, total)
})

// 3. Ürün detay
app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return sendError(res, 400, 'INVALID_ID', 'Ürün id sayı olmalı.')
  const product = products.find((p) => p.id === id)
  if (!product) return sendError(res, 404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı.')
  sendOk(res, product)
})

// 4. Benzer ürünler
app.get('/api/products/:id/similar', (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return sendError(res, 400, 'INVALID_ID', 'Ürün id sayı olmalı.')
  const product = products.find((p) => p.id === id)
  if (!product) return sendError(res, 404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı.')
  const similar = products
    .filter((p) => p.id !== id && p.categorySlug === product.categorySlug)
    .sort((a, b) => Math.abs(a.price - product.price) - Math.abs(b.price - product.price))
    .slice(0, 4)
  sendOk(res, similar)
})

// 5. Filtre seçenekleri (yan panel için)
app.get('/api/filters', (_req, res) => {
  const sizes = [...new Set(products.flatMap((p) => p.sizes))].sort(
    (a, b) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b),
  )
  const colorMap = new Map<string, string>()
  for (const p of products) colorMap.set(p.colorName, p.color)
  const prices = products.map((p) => p.price)
  const filters: ProductFilters = {
    sizes,
    colors: [...colorMap].map(([name, hex]) => ({ name, hex })),
    priceRange: { min: Math.floor(Math.min(...prices)), max: Math.ceil(Math.max(...prices)) },
  }
  sendOk(res, filters)
})

// 6. Kategoriler
app.get('/api/categories', (_req, res) => {
  sendOk(res, categories)
})

// 7. Kategori detay
app.get('/api/categories/:slug', (req, res) => {
  const category = categories.find((c) => c.slug === req.params.slug)
  if (!category) return sendError(res, 404, 'CATEGORY_NOT_FOUND', 'Kategori bulunamadı.')
  sendOk(res, category)
})

// 8. Markalar
app.get('/api/brands', (_req, res) => {
  sendOk(res, brands)
})

// 9. Marka detay
app.get('/api/brands/:slug', (req, res) => {
  const brand = brands.find((b) => b.slug === req.params.slug)
  if (!brand) return sendError(res, 404, 'BRAND_NOT_FOUND', 'Marka bulunamadı.')
  sendOk(res, brand)
})

// 10. Kampanyalar
app.get('/api/campaigns', (_req, res) => {
  sendOk(res, campaigns)
})

// 11. Kampanya detay
app.get('/api/campaigns/:slug', (req, res) => {
  const campaign = campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) return sendError(res, 404, 'CAMPAIGN_NOT_FOUND', 'Kampanya bulunamadı.')
  sendOk(res, campaign)
})

// 12. Bannerlar
app.get('/api/banners', (req, res) => {
  const placement = str(req.query.placement)
  sendOk(res, placement ? banners.filter((b) => b.placement === placement) : banners)
})

// 13. Arama sonuçları (filtre, sıralama, sayfalama)
app.get('/api/search', (req, res) => {
  const parsed = parseProductQuery(req.query)
  if (!parsed.ok) return sendError(res, 400, parsed.code, parsed.message)
  if (!parsed.query.q) return sendError(res, 400, 'MISSING_QUERY', 'q parametresi gerekli.')
  const { items, page, limit, total } = runProductQuery(parsed.query)
  sendPage(res, items, page, limit, total)
})

// 14. Arama önerileri
app.get('/api/search/suggestions', (req, res) => {
  const q = str(req.query.q)
  if (!q) return sendOk(res, [])
  const text = lower(q)
  const names = products.map((p) => p.name)
  const categoryNames = categories.map((c) => c.name)
  const unique = [...new Set([...categoryNames, ...names])]
  sendOk(res, unique.filter((n) => lower(n).includes(text)).slice(0, 6))
})

// Tanımsız uçlar
app.use('/api', (_req, res) => {
  sendError(res, 404, 'NOT_FOUND', 'Böyle bir uç yok.')
})

// Beklenmeyen hatalar
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err)
  sendError(res, 500, 'INTERNAL_ERROR', 'Sunucuda beklenmeyen bir hata oluştu.')
})

app.listen(PORT, () => {
  console.log(`API hazır: http://127.0.0.1:${PORT}/api/health`)
})
