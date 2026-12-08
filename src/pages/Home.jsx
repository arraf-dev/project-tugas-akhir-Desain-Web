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
      <section className="rounded-2xl border border-ink-muted/20 bg-surface-card p-6 sm:p-10 dark:border-white/10 dark:bg-surface-dark-card">
        <p className="text-xs font-semibold tracking-wider text-brand-secondary uppercase">
          {CAFE_INFO.tagline}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {CAFE_INFO.name}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-ink-muted sm:text-base dark:text-[#b5a8a0]">
          {CAFE_INFO.story}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
          >
            Lihat Menu
          </button>
          <Link
            to="/about"
            className="inline-flex min-h-11 items-center rounded-lg border border-ink-muted/30 px-5 text-sm font-medium hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
          >
            Tentang &amp; Lokasi FT UNY
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-ink-muted/20 bg-surface-card p-6 dark:border-white/10 dark:bg-surface-dark-card">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Info Lokasi &amp; Jam Buka</h2>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                operationalStatus.isOpen
                  ? 'bg-brand-accent/15 text-brand-accent dark:bg-brand-accent/30 dark:text-[#8fd9bf]'
                  : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200'
              }`}
            >
              {operationalStatus.statusLabel}
            </span>
          </div>
          <p className="mt-2 text-sm text-ink-muted dark:text-[#b5a8a0]">
            {CAFE_INFO.address}
          </p>
          <p className="mt-2 text-sm">
            Jam Operasional: <strong>{operationalStatus.hoursLabel}</strong> ({operationalStatus.currentWibTime})
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-surface-light p-3 dark:bg-surface-dark">
              <p className="text-xs text-ink-muted dark:text-[#b5a8a0]">Meja Indoor Kosong</p>
              <p className="mt-1 text-lg font-bold">
                {seatAvailability.indoor.available} / {seatAvailability.indoor.total}
              </p>
            </div>
            <div className="rounded-lg bg-surface-light p-3 dark:bg-surface-dark">
              <p className="text-xs text-ink-muted dark:text-[#b5a8a0]">Meja Semi-Outdoor Kosong</p>
              <p className="mt-1 text-lg font-bold">
                {seatAvailability.semiOutdoor.available} / {seatAvailability.semiOutdoor.total}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-ink-muted/20 bg-surface-card p-6 dark:border-white/10 dark:bg-surface-dark-card">
          <h2 className="text-lg font-semibold">Mood Brew — Lagi ngerasa gimana hari ini?</h2>
          <p className="mt-1 text-sm text-ink-muted dark:text-[#b5a8a0]">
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
              className="min-h-11 w-full rounded-lg border border-ink-muted/30 bg-surface-card px-3 text-sm dark:border-white/15 dark:bg-surface-dark"
            />
            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-4 text-sm font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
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
            <Link to="/products" className="text-sm font-medium text-brand-primary underline underline-offset-4 hover:text-brand-secondary dark:text-brand-secondary">
              Lihat Semua Menu
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredMenu.map(item => (
              <li
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-ink-muted/20 bg-surface-card p-4 dark:border-white/10 dark:bg-surface-dark-card"
              >
                <div>
                  <p className="text-xs font-semibold text-brand-secondary">{item.category}</p>
                  <h3 className="mt-1 font-semibold">{item.name}</h3>
                  <p className="mt-1 text-xs text-ink-muted dark:text-[#b5a8a0]">{item.shortDesc}</p>
                </div>
                <p className="mt-3 text-sm font-bold text-brand-primary dark:text-brand-secondary">{formatRupiah(item.price)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
