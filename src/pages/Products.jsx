import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductDetailModal from '../components/ProductDetailModal.jsx'
import { useCart } from '../hooks/useCart.js'
import { useMenu } from '../hooks/useMenu.js'
import { formatRupiah } from '../utils/cafeInfo.js'
import { MENU_CATEGORIES, PRICE_RANGES, filterMenu } from '../utils/menu.js'
import { MOOD_PREFERENCES, MOOD_TRANSPARENCY_NOTE, analyzeMood } from '../utils/moodBrew.js'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialMood = searchParams.get('mood') ?? ''

  const { menu, isLoading, isError, isEmpty, errorMessage, retry } = useMenu()
  const { onAddToCart } = useCart()

  const [filterState, setFilterState] = useState({
    category: 'Semua',
    priceRange: 'all',
    moodText: initialMood,
    preference: null,
  })
  const [moodDraft, setMoodDraft] = useState(initialMood)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const moodResult = useMemo(
    () =>
      analyzeMood({
        inputText: filterState.moodText,
        preference: filterState.preference,
        menu,
      }),
    [filterState.moodText, filterState.preference, menu],
  )

  const recommendedProducts = useMemo(() => {
    if (!moodResult?.recommendedIds?.length) return []
    const idSet = new Set(moodResult.recommendedIds)
    return menu.filter(item => idSet.has(item.id))
  }, [moodResult, menu])

  const filteredMenu = useMemo(() => filterMenu(menu, filterState), [menu, filterState])

  function onChangeCategory(category) {
    setFilterState(prev => ({ ...prev, category }))
  }

  function onChangePriceRange(priceRange) {
    setFilterState(prev => ({ ...prev, priceRange }))
  }

  function onSubmitMood(text) {
    const trimmed = String(text ?? '').trim()
    setFilterState(prev => ({
      ...prev,
      moodText: trimmed,
      preference: null,
    }))
    if (trimmed) {
      setSearchParams({ mood: trimmed })
    } else {
      setSearchParams({})
    }
  }

  function onChangePreference(prefKey) {
    setFilterState(prev => ({
      ...prev,
      preference: prev.preference === prefKey ? null : prefKey,
    }))
  }

  function onResetMood() {
    setMoodDraft('')
    setFilterState(prev => ({ ...prev, moodText: '', preference: null }))
    setSearchParams({})
  }

  function onSelectProduct(menuItem) {
    setSelectedProduct(menuItem)
  }

  function handleMoodFormSubmit(event) {
    event.preventDefault()
    onSubmitMood(moodDraft)
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold sm:text-3xl">Menu Cafe Jawara</h1>
        <p className="text-sm text-ink-muted dark:text-[#b5a8a0]">
          Pilih kategori, rentang harga, atau gunakan Mood Brew untuk menemukan menu yang cocok.
        </p>
      </header>

      <section
        aria-label="Rekomendasi Mood Brew"
        className="rounded-xl border border-ink-muted/20 bg-surface-card p-5 dark:border-white/10 dark:bg-surface-dark-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">Mood Brew</h2>
          {moodResult && (
            <button
              type="button"
              onClick={onResetMood}
              className="text-xs font-medium text-brand-secondary underline underline-offset-4"
            >
              Reset Mood
            </button>
          )}
        </div>

        <form onSubmit={handleMoodFormSubmit} className="mt-3 flex flex-col gap-2 sm:flex-row">
          <label htmlFor="products-mood-input" className="sr-only">
            Lagi ngerasa gimana hari ini?
          </label>
          <input
            id="products-mood-input"
            type="text"
            value={moodDraft}
            onChange={event => setMoodDraft(event.target.value)}
            placeholder="Lagi ngerasa gimana hari ini? (misal: capek nugas, butuh segar)"
            className="min-h-11 flex-1 rounded-lg border border-ink-muted/30 bg-surface-card px-3 text-sm dark:border-white/15 dark:bg-surface-dark"
          />
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-primary px-4 text-sm font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
          >
            Analisis Mood
          </button>
        </form>

        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Pilih preferensi rasa">
          {MOOD_PREFERENCES.map(pref => {
            const isActive = (filterState.preference || moodResult?.suggestedPref) === pref.key
            return (
              <button
                key={pref.key}
                type="button"
                onClick={() => onChangePreference(pref.key)}
                aria-pressed={isActive}
                className={`min-h-9 rounded-full border px-3 text-xs font-medium ${
                  isActive
                    ? 'border-brand-primary bg-brand-primary text-white dark:border-brand-secondary dark:bg-brand-secondary dark:text-surface-dark'
                    : 'border-ink-muted/30 hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10'
                }`}
              >
                {pref.label}
              </button>
            )
          })}
        </div>

        <p className="mt-2 text-xs text-ink-muted dark:text-[#b5a8a0]">{MOOD_TRANSPARENCY_NOTE}</p>

        {moodResult && (
          <div className="mt-4 space-y-3 border-t border-ink-muted/20 pt-4 dark:border-white/10">
            <div className="text-sm">
              {moodResult.inputText && (
                <p>
                  Input: <strong>&ldquo;{moodResult.inputText}&rdquo;</strong> · Deteksi emosi:{' '}
                  <strong>{moodResult.detectedEmotion}</strong>
                </p>
              )}
              {moodResult.suggestedPref ? (
                <p className="text-ink-muted dark:text-[#b5a8a0]">
                  Preferensi rasa aktif: <strong className="capitalize">{moodResult.suggestedPref}</strong>
                </p>
              ) : (
                <p className="text-ink-muted dark:text-[#b5a8a0]">
                  Suasana hati terdeteksi netral. Silakan pilih chip preferensi rasa di atas secara manual.
                </p>
              )}
            </div>

            {recommendedProducts.length > 0 && (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {recommendedProducts.map(item => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="flex w-full flex-col items-start rounded-lg border border-ink-muted/25 bg-surface-light p-3 text-left hover:border-brand-secondary hover:bg-brand-secondary/5 dark:border-white/10 dark:bg-surface-dark dark:hover:bg-white/5"
                    >
                      <span className="text-xs font-semibold text-brand-secondary">{item.category}</span>
                      <span className="font-semibold">{item.name}</span>
                      <span className="mt-1 text-sm font-medium text-brand-primary dark:text-brand-secondary">{formatRupiah(item.price)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      <section aria-label="Filter katalog menu" className="space-y-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori">
          {MENU_CATEGORIES.map(category => {
            const isActive = filterState.category === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeCategory(category)}
                className={`min-h-10 rounded-lg border px-4 text-sm font-medium ${
                  isActive
                    ? 'border-brand-primary bg-brand-primary text-white dark:border-brand-secondary dark:bg-brand-secondary dark:text-surface-dark'
                    : 'border-ink-muted/30 bg-surface-card hover:bg-brand-secondary/10 dark:border-white/15 dark:bg-surface-dark-card dark:hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter rentang harga">
          {PRICE_RANGES.map(range => {
            const isActive = filterState.priceRange === range.key
            return (
              <button
                key={range.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChangePriceRange(range.key)}
                className={`min-h-9 rounded-full border px-3.5 text-xs font-medium ${
                  isActive
                    ? 'border-brand-primary bg-brand-primary text-white dark:border-brand-secondary dark:bg-brand-secondary dark:text-surface-dark'
                    : 'border-ink-muted/30 bg-surface-card hover:bg-brand-secondary/10 dark:border-white/15 dark:bg-surface-dark-card dark:hover:bg-white/10'
                }`}
              >
                {range.label}
              </button>
            )
          })}
        </div>
      </section>

      <section aria-label="Daftar menu">
        {isLoading && (
          <div role="status" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-44 animate-pulse rounded-xl border border-ink-muted/20 bg-surface-card dark:border-white/10 dark:bg-surface-dark-card"
              />
            ))}
          </div>
        )}

        {isError && (
          <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950/40">
            <p className="font-semibold text-red-800 dark:text-red-200">{errorMessage}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-3 inline-flex min-h-10 items-center rounded-lg bg-brand-primary px-4 text-sm font-medium text-white dark:bg-brand-secondary dark:text-surface-dark"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {isEmpty && (
          <p role="status" className="rounded-xl border border-ink-muted/20 bg-surface-card p-6 text-sm text-ink-muted dark:border-white/10 dark:bg-surface-dark-card dark:text-[#b5a8a0]">
            Katalog menu masih kosong. Silakan kembali beberapa saat lagi.
          </p>
        )}

        {!isLoading && !isError && !isEmpty && filteredMenu.length === 0 && (
          <div role="status" className="rounded-xl border border-ink-muted/20 bg-surface-card p-6 text-sm dark:border-white/10 dark:bg-surface-dark-card">
            <p>Tidak ada menu yang cocok dengan kombinasi filter kategori dan rentang harga saat ini.</p>
            <button
              type="button"
              onClick={() => {
                onChangeCategory('Semua')
                onChangePriceRange('all')
              }}
              className="mt-3 inline-flex min-h-10 items-center rounded-lg border border-ink-muted/30 px-4 text-xs font-medium hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
            >
              Tampilkan Semua Menu
            </button>
          </div>
        )}

        {!isLoading && !isError && filteredMenu.length > 0 && (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMenu.map(item => (
              <li
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-ink-muted/20 bg-surface-card p-4 dark:border-white/10 dark:bg-surface-dark-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-brand-secondary">{item.category}</span>
                    {item.variants.length > 0 && (
                      <span className="rounded bg-surface-light px-2 py-0.5 text-xs text-ink-muted dark:bg-surface-dark dark:text-[#b5a8a0]">
                        {item.variants.join(' / ')}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 text-base font-bold">{item.name}</h3>
                  <p className="mt-1 text-xs text-ink-muted dark:text-[#b5a8a0]">{item.shortDesc}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-brand-primary dark:text-brand-secondary">{formatRupiah(item.price)}</span>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="inline-flex min-h-10 items-center rounded-lg bg-brand-primary px-3.5 text-xs font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
                  >
                    Detail &amp; Pesan
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ProductDetailModal
        key={selectedProduct?.id ?? 'closed'}
        selectedProduct={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={onAddToCart}
      />
    </div>
  )
}
