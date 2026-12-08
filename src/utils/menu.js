export const MENU_CATEGORIES = [
  'Semua',
  'Kopi',
  'Non-Kopi',
  'Makanan Berat',
  'Camilan',
]

export const PRICE_RANGES = [
  { key: 'all', label: 'Semua Harga' },
  { key: 'under10k', label: '< Rp10.000' },
  { key: '10k-18k', label: 'Rp10.000–Rp18.000' },
  { key: 'above18k', label: '> Rp18.000' },
]

export function resolveAssetUrl(assetPath) {
  if (!assetPath) return ''
  if (/^https?:\/\//i.test(assetPath)) return assetPath
  const cleanPath = assetPath.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${cleanPath}`
}

export function validateMenuSchema(menu) {
  if (!Array.isArray(menu)) {
    throw new Error('Format data menu tidak valid.')
  }

  const seenIds = new Set()
  for (const item of menu) {
    const validBasic =
      item &&
      typeof item.id === 'string' &&
      item.id.trim() &&
      typeof item.name === 'string' &&
      item.name.trim() &&
      typeof item.category === 'string' &&
      Number.isFinite(item.price) &&
      item.price >= 0

    if (!validBasic || seenIds.has(item.id)) {
      throw new Error('Terdapat item menu dengan struktur atau ID tidak valid.')
    }
    seenIds.add(item.id)
  }

  return menu
}

export async function fetchMenu(signal) {
  const signals = [AbortSignal.timeout(10000)]
  if (signal) signals.push(signal)

  const response = await fetch(`${import.meta.env.BASE_URL}data/menu.json`, {
    signal: AbortSignal.any(signals),
  })

  if (!response.ok) {
    throw new Error('Katalog menu belum dapat dimuat.')
  }

  const data = await response.json()
  return validateMenuSchema(data)
}

export function matchesPriceRange(price, priceRange) {
  switch (priceRange) {
    case 'under10k':
      return price < 10000
    case '10k-18k':
      return price >= 10000 && price <= 18000
    case 'above18k':
      return price > 18000
    case 'all':
    default:
      return true
  }
}

export function filterMenu(menu, filterState = {}) {
  const { category = 'Semua', priceRange = 'all' } = filterState
  return menu.filter(item => {
    const matchCategory = category === 'Semua' || item.category === category
    const matchPrice = matchesPriceRange(item.price, priceRange)
    return matchCategory && matchPrice
  })
}

export function getFeaturedMenu(menu, excludeIds = [], limit = 4) {
  const excluded = new Set(excludeIds)
  return menu
    .filter(item => item.isFeatured && !excluded.has(item.id))
    .slice(0, limit)
}
