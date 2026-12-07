import { useEffect, useState } from 'react'
import { fetchMenu, matchingProducts } from '../utils/menu.js'

const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

export default function MenuList({ preference }) {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const ItemHeading = preference ? 'h3' : 'h2'

  useEffect(() => {
    const controller = new AbortController()
    async function loadMenu() {
      try {
        const menu = await fetchMenu(controller.signal)
        const items = matchingProducts(menu, preference)
        if (!controller.signal.aborted) setResult({ empty: menu.length === 0, items })
      } catch {
        if (!controller.signal.aborted) setResult({ error: true })
      }
    }
    loadMenu()
    return () => controller.abort()
  }, [preference, attempt])

  if (!result) return <p role="status">Memuat katalog…</p>
  if (result.error) return <div>
    <p role="status">Katalog belum dapat dimuat.</p>
    <button className="min-h-11 cursor-pointer underline underline-offset-4" onClick={() => {
      setResult(null)
      setAttempt(attempt + 1)
    }}>Muat ulang katalog</button>
  </div>
  if (result.empty) return <p>Katalog masih kosong. Rekomendasi akan tersedia setelah menu ditambahkan.</p>
  if (!result.items.length) return <p>Belum ada menu dengan preferensi {preference.toLowerCase()}.</p>

  const allSamples = result.items.every(item => item.isSample === true)
  return <>
    {allSamples && <p className="mt-2 text-sm text-neutral-600">Menu dan harga berikut adalah contoh untuk pengujian.</p>}
    <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {result.items.map(item => <li key={item.id} className="rounded-lg border border-stone-300 p-4 wrap-anywhere">
        <ItemHeading className="font-semibold">{item.name}</ItemHeading>
        {!allSamples && item.isSample === true && <small>Menu dan harga contoh</small>}
        {Number.isFinite(item.price) && item.price >= 0 && <p className="mt-1">{rupiah.format(item.price)}</p>}
        {item.preferences?.length > 0 && <p className="mt-1 text-sm text-neutral-600">{item.preferences.join(' · ')}</p>}
      </li>)}
    </ul>
  </>
}
