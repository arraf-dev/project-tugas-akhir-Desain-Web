import { useEffect, useMemo, useRef, useState } from 'react'
import { RiCloseLine, RiEqualizerLine, RiSearchLine } from 'react-icons/ri'
import { useSearchParams } from 'react-router-dom'
import FloatingPillPagination from '../components/FloatingPillPagination.jsx'
import ProductDetailModal from '../components/ProductDetailModal.jsx'
import { MenuCardSkeleton } from '../components/Skeleton.jsx'
import { useCart } from '../hooks/useCart.js'
import { useMenu } from '../hooks/useMenu.js'
import { formatRupiah } from '../utils/cafeInfo.js'
import { MENU_CATEGORIES, PRICE_RANGES, filterMenu, resolveAssetUrl } from '../utils/menu.js'
import { MOOD_PREFERENCES, MOOD_TRANSPARENCY_NOTE, analyzeMood } from '../utils/moodBrew.js'

function MenuCardImage({ item, className = 'mb-3 aspect-square w-full rounded-lg', fallbackTextClassName = 'px-3 text-center text-xs' }) {
  const [imageError, setImageError] = useState(false)
  const imageUrl = resolveAssetUrl(item.image)

  return (
    <div
      className={`overflow-hidden border border-ink-muted/20 bg-surface-light dark:border-white/10 dark:bg-surface-dark ${className}`}
    >
      {!imageError && imageUrl ? (
        <img
          src={imageUrl}
          alt={item.name}
          loading="lazy"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className={`flex h-full w-full items-center justify-center text-ink-muted dark:text-[#b5a8a0] ${fallbackTextClassName}`}>
          Foto {item.name} belum tersedia
        </div>
      )}
    </div>
  )
}

function PriceRangeDropdown({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef(null)

  const activeRange = PRICE_RANGES.find(range => range.key === value) ?? PRICE_RANGES[0]
  const isFiltered = value !== 'all'

  useEffect(() => {
    if (!isOpen) return undefined

    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`Filter rentang harga: ${activeRange.label}`}
        title={`Filter harga: ${activeRange.label}`}
        className={`inline-flex size-10 items-center justify-center rounded-full border transition-colors ${
          isFiltered || isOpen
            ? 'border-brand-primary bg-brand-primary text-white dark:border-brand-secondary dark:bg-brand-secondary dark:text-surface-dark'
            : 'border-ink-muted/30 bg-surface-card text-ink-primary hover:bg-brand-secondary/10 dark:border-white/15 dark:bg-surface-dark-card dark:text-[#FBF9F6] dark:hover:bg-white/10'
        }`}
      >
        <RiEqualizerLine aria-hidden="true" className="size-4.5" />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Filter rentang harga"
          className="absolute left-0 top-full z-30 mt-2 w-48 rounded-xl border border-ink-muted/20 bg-surface-card p-1.5 shadow-lg sm:left-auto sm:right-0 dark:border-white/10 dark:bg-surface-dark-card"
        >
          <p className="px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-ink-muted uppercase dark:text-[#b5a8a0]">
            Rentang Harga
          </p>
          {PRICE_RANGES.map(range => {
            const isActive = range.key === value
            return (
              <button
                key={range.key}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                onClick={() => {
                  onChange(range.key)
                  setIsOpen(false)
                }}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-primary text-white dark:bg-brand-secondary dark:text-surface-dark'
                    : 'text-ink-primary hover:bg-brand-secondary/10 dark:text-[#FBF9F6] dark:hover:bg-white/10'
                }`}
              >
                <span>{range.label}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

const ITEMS_PER_PAGE = 9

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
  const [searchText, setSearchText] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const menuSectionRef = useRef(null)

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

  const categoryCounts = useMemo(
    () =>
      Object.fromEntries(
        MENU_CATEGORIES.map(category => [
          category,
          category === 'Semua' ? menu.length : menu.filter(item => item.category === category).length,
        ]),
      ),
    [menu],
  )

  const filteredMenu = useMemo(() => {
    const query = searchText.trim().toLocaleLowerCase()
    return filterMenu(menu, filterState).filter(item => {
      if (!query) return true
      const searchableText = [item.name, item.category, item.shortDesc, ...item.variants]
        .filter(Boolean)
        .join(' ')
        .toLocaleLowerCase()
      return searchableText.includes(query)
    })
  }, [menu, filterState, searchText])
  const totalPages = Math.max(1, Math.ceil(filteredMenu.length / ITEMS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedMenu = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE
    return filteredMenu.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredMenu, safePage])

  function onChangeCategory(category) {
    setFilterState(prev => ({ ...prev, category }))
    setCurrentPage(1)
  }

  function onChangePriceRange(priceRange) {
    setFilterState(prev => ({ ...prev, priceRange }))
    setCurrentPage(1)
  }

  function onPageChange(page) {
    setCurrentPage(page)
    menuSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
                      className="flex w-full items-center gap-3 rounded-lg border border-ink-muted/25 bg-surface-light p-3 text-left hover:border-brand-secondary hover:bg-brand-secondary/5 dark:border-white/10 dark:bg-surface-dark dark:hover:bg-white/5"
                    >
                      <MenuCardImage
                        item={item}
                        className="size-16 shrink-0 rounded-md"
                        fallbackTextClassName="px-1 text-center text-[10px] leading-tight"
                      />
                      <div className="flex min-w-0 flex-col items-start">
                        <span className="text-xs font-semibold text-brand-secondary">{item.category}</span>
                        <span className="font-semibold">{item.name}</span>
                        <span className="mt-1 text-sm font-medium text-brand-primary dark:text-brand-secondary">{formatRupiah(item.price)}</span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      <section
        aria-label="Pencarian dan filter katalog menu"
        className="space-y-4"
      >
        <header className="space-y-2">
          <h1 className="text-2xl font-bold sm:text-3xl">Menu Cafe Jawara</h1>
          <p className="text-sm text-ink-muted dark:text-[#b5a8a0]">
            Pilih kategori, rentang harga, atau gunakan Mood Brew untuk menemukan menu yang cocok.
          </p>
        </header>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="flex min-h-11 w-full items-center gap-2 rounded-lg border border-ink-muted/30 bg-surface-card px-3 focus-within:border-brand-secondary dark:border-white/15 dark:bg-surface-dark-card lg:max-w-sm">
            <label htmlFor="products-search" className="sr-only">
              Cari menu
            </label>
            <RiSearchLine aria-hidden="true" className="size-5 shrink-0 text-ink-muted" />
            <input
              id="products-search"
              type="text"
              value={searchText}
              onChange={event => {
                setSearchText(event.target.value)
                setCurrentPage(1)
              }}
              placeholder="Cari nama menu..."
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-muted dark:placeholder:text-[#b5a8a0]"
            />
            {searchText && (
              <button
                type="button"
                onClick={() => {
                  setSearchText('')
                  setCurrentPage(1)
                }}
                aria-label="Hapus pencarian"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-brand-secondary/10 hover:text-ink-primary dark:hover:bg-white/10 dark:hover:text-[#FBF9F6]"
              >
                <RiCloseLine aria-hidden="true" className="size-5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:flex-1 lg:justify-end" role="group" aria-label="Filter kategori menu">
            {MENU_CATEGORIES.map(category => {
              const isActive = filterState.category === category
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onChangeCategory(category)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 text-sm font-medium ${
                    isActive
                      ? 'border-brand-primary bg-brand-primary text-white dark:border-brand-secondary dark:bg-brand-secondary dark:text-surface-dark'
                      : 'border-ink-muted/30 bg-surface-card hover:bg-brand-secondary/10 dark:border-white/15 dark:bg-surface-dark-card dark:hover:bg-white/10'
                  }`}
                >
                  {category}
                  <span
                    className={`min-w-5 rounded-full px-1.5 py-0.5 text-center text-xs ${
                      isActive
                        ? 'bg-white/20 text-white dark:bg-surface-dark/15 dark:text-surface-dark'
                        : 'bg-surface-light text-ink-muted dark:bg-surface-dark dark:text-[#b5a8a0]'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              )
            })}

            <PriceRangeDropdown value={filterState.priceRange} onChange={onChangePriceRange} />
          </div>
        </div>
      </section>

      <section ref={menuSectionRef} aria-label="Daftar menu" className="scroll-mt-24 space-y-6">
        {isLoading && (
          <div role="status" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <span className="sr-only">Memuat katalog menu...</span>
            {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
              <MenuCardSkeleton key={index} />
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
            <p>Tidak ada menu yang cocok dengan pencarian dan filter saat ini.</p>
            <button
              type="button"
              onClick={() => {
                onChangeCategory('Semua')
                onChangePriceRange('all')
                setSearchText('')
              }}
              className="mt-3 inline-flex min-h-10 items-center rounded-lg border border-ink-muted/30 px-4 text-xs font-medium hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
            >
              Tampilkan Semua Menu
            </button>
          </div>
        )}

        {!isLoading && !isError && filteredMenu.length > 0 && (
          <>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedMenu.map(item => (
              <li
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-ink-muted/20 bg-surface-card p-4 dark:border-white/10 dark:bg-surface-dark-card"
              >
                <div>
                  <MenuCardImage item={item} />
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
                    Pesan
                  </button>
                </div>
              </li>
              ))}
            </ul>

            <FloatingPillPagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={onPageChange}
            />
          </>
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
