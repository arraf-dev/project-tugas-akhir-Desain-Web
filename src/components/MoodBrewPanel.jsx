import { useState } from 'react'
import { RiAddLine, RiCheckLine, RiCupLine, RiRefreshLine, RiSparkling2Line } from 'react-icons/ri'
import { formatRupiah } from '../utils/cafeInfo.js'
import { resolveAssetUrl } from '../utils/menu.js'
import { MOOD_PREFERENCES, MOOD_TRANSPARENCY_NOTE } from '../utils/moodBrew.js'

const MAX_MOOD_LENGTH = 500
const RECOMMENDATIONS_PER_VIEW = 3

function RecommendationThumb({ item }) {
  const [imageError, setImageError] = useState(false)
  const imageUrl = resolveAssetUrl(item.image)

  return (
    <div className="size-20 shrink-0 overflow-hidden rounded-lg border border-ink-muted/20 bg-surface-light sm:size-24 dark:border-white/10 dark:bg-surface-dark">
      {!imageError && imageUrl ? (
        <img
          src={imageUrl}
          alt={item.name}
          loading="lazy"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center px-1.5 text-center text-[10px] leading-tight text-ink-muted dark:text-[#b5a8a0]">
          Foto belum tersedia
        </div>
      )}
    </div>
  )
}

export default function MoodBrewPanel({
  moodDraft,
  onMoodDraftChange,
  activePreference,
  moodResult,
  recommendedProducts,
  recommendationBatch = 0,
  onCycleRecommendations,
  onSubmitMood,
  onChangePreference,
  onResetMood,
  onSelectProduct,
  onAddToCart,
}) {
  const [validationError, setValidationError] = useState('')
  const [addedItemId, setAddedItemId] = useState(null)

  const charCount = moodDraft.length
  const isOverLimit = charCount > MAX_MOOD_LENGTH
  const totalMatches = recommendedProducts.length
  const totalBatches = Math.max(1, Math.ceil(totalMatches / RECOMMENDATIONS_PER_VIEW))
  const safeBatch = totalMatches > 0 ? recommendationBatch % totalBatches : 0
  const startIndex = safeBatch * RECOMMENDATIONS_PER_VIEW
  const visibleRecommendations = recommendedProducts.slice(
    startIndex,
    startIndex + RECOMMENDATIONS_PER_VIEW,
  )
  const rangeEnd = Math.min(startIndex + visibleRecommendations.length, totalMatches)

  function handleTextChange(event) {
    const nextValue = event.target.value
    onMoodDraftChange(nextValue)
    if (validationError && nextValue.trim().length > 0 && nextValue.length <= MAX_MOOD_LENGTH) {
      setValidationError('')
    }
  }

  function handleFormSubmit(event) {
    event.preventDefault()
    const trimmed = moodDraft.trim()

    if (!trimmed) {
      setValidationError('Tuliskan suasana hatimu terlebih dahulu sebelum generate rekomendasi.')
      return
    }

    if (moodDraft.length > MAX_MOOD_LENGTH) {
      setValidationError(`Teks melebihi batas ${MAX_MOOD_LENGTH} karakter. Kurangi ${moodDraft.length - MAX_MOOD_LENGTH} karakter lagi.`)
      return
    }

    setValidationError('')
    onSubmitMood(trimmed)
  }

  function handleReset() {
    setValidationError('')
    setAddedItemId(null)
    onResetMood()
  }

  function handleQuickAdd(item) {
    const defaultVariant = Array.isArray(item.variants) && item.variants.length > 0 ? item.variants[0] : ''
    onAddToCart(item, defaultVariant, '')
    setAddedItemId(item.id)
    window.setTimeout(() => {
      setAddedItemId(prev => (prev === item.id ? null : prev))
    }, 1500)
  }

  return (
    <section
      id="mood-brew"
      aria-label="Rekomendasi Mood Brew"
      className="scroll-mt-24 rounded-2xl border border-ink-muted/20 bg-surface-card p-5 shadow-xs sm:p-6 lg:p-8 dark:border-white/10 dark:bg-surface-dark-card"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Panel Kiri: Area Input Mood Brew */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-secondary/15 px-3 py-1 text-xs font-semibold text-brand-primary dark:bg-brand-secondary/20 dark:text-brand-secondary">
                <RiSparkling2Line aria-hidden="true" className="size-3.5" />
                Mood Brew
              </span>
              <h2 className="text-xl font-bold tracking-tight text-ink-primary sm:text-2xl dark:text-[#FBF9F6]">
                Ceritakan Suasana Hatimu Hari Ini
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted dark:text-[#b5a8a0]">
                Tulis kondisimu hari ini atau pilih chip preferensi rasa cepat untuk mendapatkan rekomendasi menu yang pas.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="products-mood-input" className="text-xs font-semibold text-ink-primary dark:text-[#FBF9F6]">
                    Suasana hati hari ini
                  </label>
                  <span
                    className={`text-xs font-medium ${
                      isOverLimit ? 'text-red-600 dark:text-red-400' : 'text-ink-muted dark:text-[#b5a8a0]'
                    }`}
                  >
                    {charCount}/{MAX_MOOD_LENGTH}
                  </span>
                </div>
                <textarea
                  id="products-mood-input"
                  rows={3}
                  value={moodDraft}
                  onChange={handleTextChange}
                  aria-invalid={Boolean(validationError) || isOverLimit}
                  aria-describedby={validationError ? 'mood-brew-error' : 'mood-brew-note'}
                  placeholder="Contoh: Lagi capek nugas, pengen yang segar atau creamy..."
                  className={`w-full resize-none rounded-xl border bg-surface-light px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-secondary focus:outline-none dark:bg-surface-dark dark:text-[#FBF9F6] dark:placeholder:text-[#b5a8a0] ${
                    validationError || isOverLimit
                      ? 'border-red-500 dark:border-red-400'
                      : 'border-ink-muted/30 dark:border-white/15'
                  }`}
                />
                {validationError && (
                  <p id="mood-brew-error" role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                    {validationError}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-ink-primary dark:text-[#FBF9F6]">
                  Preferensi rasa cepat
                </p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih preferensi rasa">
                  {MOOD_PREFERENCES.map(pref => {
                    const isActive = (activePreference || moodResult?.suggestedPref) === pref.key
                    return (
                      <button
                        key={pref.key}
                        type="button"
                        onClick={() => {
                          setValidationError('')
                          onChangePreference(pref.key)
                        }}
                        aria-pressed={isActive}
                        className={`min-h-9 rounded-full border px-3 text-xs font-medium transition-colors ${
                          isActive
                            ? 'border-brand-primary bg-brand-primary text-white shadow-xs dark:border-brand-secondary dark:bg-brand-secondary dark:text-surface-dark'
                            : 'border-ink-muted/25 bg-surface-light text-ink-primary hover:border-brand-secondary/60 hover:bg-brand-secondary/10 dark:border-white/15 dark:bg-surface-dark dark:text-[#FBF9F6] dark:hover:bg-white/10'
                        }`}
                      >
                        {pref.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 text-sm font-semibold text-white transition-all hover:bg-brand-primary/90 active:scale-[0.99] dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
                >
                  <RiSparkling2Line aria-hidden="true" className="size-4" />
                  Generate Rekomendasi
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-ink-muted/30 px-4 text-sm font-medium text-ink-primary transition-colors hover:bg-brand-secondary/10 dark:border-white/15 dark:text-[#FBF9F6] dark:hover:bg-white/10"
                >
                  <RiRefreshLine aria-hidden="true" className="size-4" />
                  Reset
                </button>
              </div>
            </form>
          </div>

          <p id="mood-brew-note" className="border-t border-ink-muted/15 pt-3 text-xs leading-relaxed text-ink-muted dark:border-white/10 dark:text-[#b5a8a0]">
            {MOOD_TRANSPARENCY_NOTE}
          </p>
        </div>

        {/* Panel Kanan: Area Hasil Rekomendasi */}
        <div
          aria-live="polite"
          className="flex flex-col rounded-xl border border-ink-muted/15 bg-surface-light/80 p-4 sm:p-5 lg:col-span-7 dark:border-white/10 dark:bg-surface-dark/60"
        >
          {!moodResult && (
            <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-brand-secondary/15 text-brand-primary dark:bg-brand-secondary/20 dark:text-brand-secondary">
                <RiCupLine aria-hidden="true" className="size-6" />
              </div>
              <h3 className="mt-3 text-base font-bold text-ink-primary dark:text-[#FBF9F6]">
                Siap Meracik Rekomendasi
              </h3>
              <p className="mt-1 max-w-sm text-xs leading-relaxed text-ink-muted dark:text-[#b5a8a0]">
                Tuliskan suasana hatimu di sebelah kiri atau pilih salah satu chip rasa untuk menampilkan hingga 3 menu terbaik dari Cafe Jawara.
              </p>
            </div>
          )}

          {moodResult && (
            <div className="flex flex-1 flex-col gap-4">
              {/* Result Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-muted/15 pb-3 dark:border-white/10">
                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase dark:text-[#b5a8a0]">
                    Hasil Analisis Mood
                  </p>
                  {moodResult.inputText && (
                    <p className="text-xs text-ink-primary dark:text-[#FBF9F6]">
                      &ldquo;<span className="font-medium">{moodResult.inputText}</span>&rdquo;
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center rounded-full border border-ink-muted/20 bg-surface-card px-2.5 py-1 text-xs font-medium text-ink-primary dark:border-white/15 dark:bg-surface-dark-card dark:text-[#FBF9F6]">
                    Emosi: <strong className="ml-1">{moodResult.detectedEmotion}</strong>
                  </span>
                  {moodResult.suggestedPref && (
                    <span className="inline-flex items-center rounded-full bg-brand-secondary/20 px-2.5 py-1 text-xs font-semibold text-brand-primary capitalize dark:text-brand-secondary">
                      Rasa: {moodResult.suggestedPref}
                    </span>
                  )}
                </div>
              </div>

              {!moodResult.suggestedPref && (
                <p className="rounded-lg border border-ink-muted/20 bg-surface-card px-3.5 py-2.5 text-xs text-ink-muted dark:border-white/10 dark:bg-surface-dark-card dark:text-[#b5a8a0]">
                  Suasana hati terdeteksi netral. Silakan pilih chip preferensi rasa di panel kiri secara manual.
                </p>
              )}

              {/* Daftar Menu Rekomendasi (3 per tampilan, bisa diputar ke menu cocok lainnya) */}
              {visibleRecommendations.length > 0 ? (
                <div className="space-y-3">
                  <ul className="grid gap-3">
                    {visibleRecommendations.map(item => {
                    const isJustAdded = addedItemId === item.id
                    return (
                      <li
                        key={item.id}
                        className="flex flex-col gap-3 rounded-xl border border-ink-muted/20 bg-surface-card p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-secondary/60 hover:shadow-md sm:flex-row sm:items-center dark:border-white/10 dark:bg-surface-dark-card dark:hover:border-brand-secondary/60"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3.5">
                          <RecommendationThumb item={item} />
                          <div className="min-w-0 flex-1 space-y-1">
                            <span className="block text-[11px] font-semibold tracking-wide text-brand-secondary uppercase">
                              {item.category}
                            </span>
                            <h3 className="truncate text-sm font-bold text-ink-primary sm:text-base dark:text-[#FBF9F6]">
                              {item.name}
                            </h3>
                            <p className="text-sm font-bold text-brand-primary dark:text-brand-secondary">
                              {formatRupiah(item.price)}
                            </p>
                            {item.tags?.length > 0 && (
                              <div className="flex flex-wrap gap-1 pt-0.5">
                                {item.tags.slice(0, 3).map(tag => (
                                  <span
                                    key={tag}
                                    className="rounded-full bg-surface-light px-2 py-0.5 text-[11px] text-ink-muted dark:bg-surface-dark dark:text-[#b5a8a0]"
                                  >
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-stretch">
                          <button
                            type="button"
                            onClick={() => handleQuickAdd(item)}
                            className={`inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg px-3 text-xs font-semibold transition-colors sm:flex-initial ${
                              isJustAdded
                                ? 'bg-brand-accent text-white'
                                : 'bg-brand-primary text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90'
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <RiCheckLine aria-hidden="true" className="size-3.5" />
                                Ditambahkan
                              </>
                            ) : (
                              <>
                                <RiAddLine aria-hidden="true" className="size-3.5" />
                                Keranjang
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectProduct(item)}
                            className="inline-flex min-h-9 flex-1 items-center justify-center rounded-lg border border-ink-muted/30 px-3 text-xs font-medium text-ink-primary transition-colors hover:bg-brand-secondary/10 sm:flex-initial dark:border-white/15 dark:text-[#FBF9F6] dark:hover:bg-white/10"
                          >
                            Detail
                          </button>
                        </div>
                      </li>
                    )
                  })}
                  </ul>

                  {totalMatches > RECOMMENDATIONS_PER_VIEW && onCycleRecommendations && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <p className="text-xs text-ink-muted dark:text-[#b5a8a0]">
                        Menampilkan {startIndex + 1}–{rangeEnd} dari {totalMatches} menu cocok
                      </p>
                      <button
                        type="button"
                        onClick={onCycleRecommendations}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-ink-muted/30 bg-surface-card px-3 text-xs font-semibold text-ink-primary transition-colors hover:border-brand-secondary/60 hover:bg-brand-secondary/10 dark:border-white/15 dark:bg-surface-dark-card dark:text-[#FBF9F6] dark:hover:bg-white/10"
                      >
                        <RiRefreshLine aria-hidden="true" className="size-3.5" />
                        Lihat Rekomendasi Lainnya
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-ink-muted/25 bg-surface-card/60 p-6 text-center dark:border-white/15 dark:bg-surface-dark-card/50">
                  <p className="text-sm font-medium text-ink-primary dark:text-[#FBF9F6]">
                    Belum ada menu yang cocok dengan kombinasi mood atau preferensi tersebut.
                  </p>
                  <p className="mt-1 text-xs text-ink-muted dark:text-[#b5a8a0]">
                    Coba pilih preferensi rasa lain atau reset pencarian mood.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-ink-muted/30 px-3.5 text-xs font-medium text-ink-primary hover:bg-brand-secondary/10 dark:border-white/15 dark:text-[#FBF9F6] dark:hover:bg-white/10"
                  >
                    <RiRefreshLine aria-hidden="true" className="size-3.5" />
                    Reset Mood
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
