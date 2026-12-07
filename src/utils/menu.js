export async function fetchMenu(signal) {
  const response = await fetch(`${import.meta.env.BASE_URL}data/menu.json`, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]),
  })
  if (!response.ok) throw new Error('Katalog belum dapat dimuat.')
  return response.json()
}

export function matchingProducts(menu, preference = '') {
  if (!Array.isArray(menu) || !menu.every(item =>
    item && ['string', 'number'].includes(typeof item.id) &&
    typeof item.name === 'string' && item.name.trim() &&
    (item.preferences === undefined || (Array.isArray(item.preferences) &&
      item.preferences.every(tag => typeof tag === 'string'))),
  )) throw new Error('Format katalog belum dapat dibaca.')

  const ids = menu.map(item => String(item.id).trim())
  if (ids.includes('') || new Set(ids).size !== ids.length) throw new Error('ID katalog tidak valid.')
  if (!preference) return menu
  const selected = preference.toLowerCase()
  return menu.filter(item => item.preferences?.some(tag => tag.trim().toLowerCase() === selected))
}
