import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useMenu } from '../hooks/useMenu.js'
import { useOperationalStatus } from '../hooks/useOperationalStatus.js'
import { CAFE_INFO, formatRupiah, getSeatAvailability } from '../utils/cafeInfo.js'
import { getFeaturedMenu } from '../utils/menu.js'

export default function Home() {
  const navigate = useNavigate()
  const { tablesData } = useCart()
  const { menu } = useMenu()
  const operationalStatus = useOperationalStatus()
  const [moodInput, setMoodInput] = useState('')

  const seatAvailability = useMemo(() => getSeatAvailability(tablesData), [tablesData])
  const featuredMenu = useMemo(() => getFeaturedMenu(menu, [], 4), [menu])

  function onSubmitMood(event) {
    event.preventDefault()
    const trimmed = moodInput.trim()
    if (trimmed) {
      navigate(`/products?mood=${encodeURIComponent(trimmed)}`)
    } else {
      navigate('/products')
    }
  }

  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-neutral-200 p-6 sm:p-10 dark:border-neutral-800">
        <p className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
          {CAFE_INFO.tagline}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {CAFE_INFO.name}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-neutral-600 sm:text-base dark:text-neutral-300">
          {CAFE_INFO.story}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="inline-flex min-h-11 items-center rounded-lg bg-neutral-900 px-5 text-sm font-semibold text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900"
          >
            Lihat Menu
          </button>
          <Link
            to="/about"
            className="inline-flex min-h-11 items-center rounded-lg border border-neutral-300 px-5 text-sm font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            Tentang &amp; Lokasi FT UNY
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 p-6 dark:border-neutral-800">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Info Lokasi &amp; Jam Buka</h2>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                operationalStatus.isOpen
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                  : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200'
              }`}
            >
              {operationalStatus.statusLabel}
            </span>
          </div>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
            {CAFE_INFO.address}
          </p>
          <p className="mt-2 text-sm">
            Jam Operasional: <strong>{operationalStatus.hoursLabel}</strong> ({operationalStatus.currentWibTime})
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-neutral-100 p-3 dark:bg-neutral-900">
              <p className="text-xs text-neutral-500">Meja Indoor Kosong</p>
              <p className="mt-1 text-lg font-bold">
                {seatAvailability.indoor.available} / {seatAvailability.indoor.total}
              </p>
            </div>
            <div className="rounded-lg bg-neutral-100 p-3 dark:bg-neutral-900">
              <p className="text-xs text-neutral-500">Meja Semi-Outdoor Kosong</p>
              <p className="mt-1 text-lg font-bold">
                {seatAvailability.semiOutdoor.available} / {seatAvailability.semiOutdoor.total}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-neutral-200 p-6 dark:border-neutral-800">
          <h2 className="text-lg font-semibold">Mood Brew — Lagi ngerasa gimana hari ini?</h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            Ceritakan suasana hatimu atau rasa yang kamu mau, kami bantu rekomendasikan menu Cafe Jawara.
          </p>
          <form onSubmit={onSubmitMood} className="mt-4 space-y-3">
            <label htmlFor="home-mood-input" className="sr-only">
              Lagi ngerasa gimana hari ini?
            </label>
            <input
              id="home-mood-input"
              type="text"
              value={moodInput}
              onChange={event => setMoodInput(event.target.value)}
              placeholder="Contoh: lagi capek nugas, butuh yang creamy atau segar..."
              className="min-h-11 w-full rounded-lg border border-neutral-300 px-3 text-sm dark:border-neutral-700 dark:bg-neutral-950"
            />
            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-lg bg-neutral-900 px-4 text-sm font-semibold text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900"
            >
              Cari Rekomendasi Menu
            </button>
          </form>
        </div>
      </section>

      {featuredMenu.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Menu Unggulan Cafe Jawara</h2>
            <Link to="/products" className="text-sm font-medium underline underline-offset-4">
              Lihat Semua Menu
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredMenu.map(item => (
              <li
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-neutral-200 p-4 dark:border-neutral-800"
              >
                <div>
                  <p className="text-xs text-neutral-500">{item.category}</p>
                  <h3 className="mt-1 font-semibold">{item.name}</h3>
                  <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">{item.shortDesc}</p>
                </div>
                <p className="mt-3 text-sm font-bold">{formatRupiah(item.price)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
