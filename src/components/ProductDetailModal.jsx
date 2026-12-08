import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CAFE_CHANNELS, formatRupiah } from '../utils/cafeInfo.js'
import { resolveAssetUrl } from '../utils/menu.js'

export default function ProductDetailModal({ selectedProduct, onClose, onAddToCart }) {
  const [selectedVariant, setSelectedVariant] = useState('')
  const [note, setNote] = useState('')
  const [variantError, setVariantError] = useState('')
  const [addedFeedback, setAddedFeedback] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    if (!selectedProduct) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProduct, onClose])

  if (!selectedProduct) return null

  const hasVariants = Array.isArray(selectedProduct.variants) && selectedProduct.variants.length > 0

  function handleAdd() {
    if (hasVariants && !selectedVariant) {
      setVariantError('Silakan pilih varian penyajian terlebih dahulu.')
      return
    }

    onAddToCart(selectedProduct, selectedVariant, note)
    setVariantError('')
    setAddedFeedback(true)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    >
      <div
        onClick={event => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-ink-muted/20 bg-surface-card p-6 shadow-xl dark:border-white/10 dark:bg-surface-dark-card"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-brand-secondary uppercase">{selectedProduct.category}</p>
            <h2 id="product-modal-title" className="mt-1 text-xl font-bold">
              {selectedProduct.name}
            </h2>
            <p className="mt-1 text-lg font-semibold text-brand-primary dark:text-brand-secondary">{formatRupiah(selectedProduct.price)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail produk"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded border border-ink-muted/30 text-sm hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-lg border border-ink-muted/20 bg-surface-light dark:border-white/10 dark:bg-surface-dark">
          {!imageError && selectedProduct.image ? (
            <img
              src={resolveAssetUrl(selectedProduct.image)}
              alt={selectedProduct.name}
              onError={() => setImageError(true)}
              className="h-48 w-full object-cover"
            />
          ) : (
            <div className="flex h-36 items-center justify-center text-sm text-ink-muted dark:text-[#b5a8a0]">
              Foto {selectedProduct.name} belum tersedia
            </div>
          )}
        </div>

        <div className="mt-4 space-y-2 text-sm">
          <p>{selectedProduct.composition || selectedProduct.shortDesc}</p>
          {selectedProduct.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {selectedProduct.tags.map(tag => (
                <span
                  key={tag}
                  className="rounded-full bg-surface-light px-2.5 py-0.5 text-xs text-ink-muted dark:bg-surface-dark dark:text-[#b5a8a0]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {selectedProduct.flavorProfile?.length > 0 && (
          <div className="mt-5">
            <h3 className="text-sm font-semibold">Karakteristik Rasa</h3>
            <ul className="mt-2 space-y-2">
              {selectedProduct.flavorProfile.map(attr => (
                <li key={attr.label} className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span>{attr.label}</span>
                    <span>{attr.value}/100</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-light dark:bg-surface-dark">
                    <div
                      className="h-full rounded-full bg-brand-secondary"
                      style={{ width: `${Math.max(0, Math.min(100, attr.value))}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {hasVariants && (
          <div className="mt-5">
            <p className="text-sm font-semibold">
              Pilih Varian Penyajian <span className="text-red-600">*</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {selectedProduct.variants.map(variant => {
                const isActive = selectedVariant === variant
                return (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => {
                      setSelectedVariant(variant)
                      setVariantError('')
                      setAddedFeedback(false)
                    }}
                    aria-pressed={isActive}
                    className={`min-h-10 rounded-lg border px-4 text-sm font-medium ${
                      isActive
                        ? 'border-brand-primary bg-brand-primary text-white dark:border-brand-secondary dark:bg-brand-secondary dark:text-surface-dark'
                        : 'border-ink-muted/30 hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10'
                    }`}
                  >
                    {variant}
                  </button>
                )
              })}
            </div>
            {variantError && (
              <p role="alert" className="mt-1.5 text-xs text-red-600">
                {variantError}
              </p>
            )}
          </div>
        )}

        <div className="mt-5">
          <label htmlFor="product-note-input" className="block text-sm font-semibold">
            Catatan Pesanan (Opsional)
          </label>
          <textarea
            id="product-note-input"
            rows={2}
            value={note}
            onChange={event => {
              setNote(event.target.value)
              setAddedFeedback(false)
            }}
            placeholder="Contoh: less sugar, es sedikit, sambal dipisah..."
            className="mt-1.5 w-full rounded-lg border border-ink-muted/30 bg-surface-card p-2.5 text-sm dark:border-white/15 dark:bg-surface-dark"
          />
        </div>

        {addedFeedback && (
          <p role="status" className="mt-3 rounded-lg bg-brand-accent/15 px-3 py-2 text-xs font-medium text-brand-accent dark:bg-brand-accent/30 dark:text-[#8fd9bf]">
            Menu berhasil ditambahkan ke keranjang.
          </p>
        )}

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-brand-primary px-4 text-sm font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
          >
            Tambah ke Keranjang
          </button>
          <Link
            to="/cart"
            onClick={onClose}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-ink-muted/30 px-4 text-sm font-medium hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
          >
            Pick-up / Dine-in
          </Link>
          <a
            href={CAFE_CHANNELS.gofood}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-brand-accent px-4 text-sm font-medium text-brand-accent hover:bg-brand-accent/10 dark:border-[#6ec4a7]/60 dark:text-[#8fd9bf] dark:hover:bg-brand-accent/20"
          >
            Pesan via GoFood
          </a>
        </div>
      </div>
    </div>
  )
}
