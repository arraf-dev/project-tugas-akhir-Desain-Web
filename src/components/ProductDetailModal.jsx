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
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl dark:bg-neutral-900"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-neutral-500 uppercase">{selectedProduct.category}</p>
            <h2 id="product-modal-title" className="mt-1 text-xl font-bold">
              {selectedProduct.name}
            </h2>
            <p className="mt-1 text-lg font-semibold">{formatRupiah(selectedProduct.price)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail produk"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded border border-neutral-300 text-sm hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-800">
          {!imageError && selectedProduct.image ? (
            <img
              src={resolveAssetUrl(selectedProduct.image)}
              alt={selectedProduct.name}
              onError={() => setImageError(true)}
              className="h-48 w-full object-cover"
            />
          ) : (
            <div className="flex h-36 items-center justify-center text-sm text-neutral-500">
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
                  className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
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
                  <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
                    <div
                      className="h-full rounded-full bg-neutral-900 dark:bg-neutral-200"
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
                        ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900'
                        : 'border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800'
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
            className="mt-1.5 w-full rounded-lg border border-neutral-300 p-2.5 text-sm dark:border-neutral-700 dark:bg-neutral-950"
          />
        </div>

        {addedFeedback && (
          <p role="status" className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
            Menu berhasil ditambahkan ke keranjang.
          </p>
        )}

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-semibold text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900"
          >
            Tambah ke Keranjang
          </button>
          <Link
            to="/cart"
            onClick={onClose}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-neutral-300 px-4 text-sm font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            Pick-up / Dine-in
          </Link>
          <a
            href={CAFE_CHANNELS.gofood}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-emerald-600 px-4 text-sm font-medium text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-950"
          >
            Pesan via GoFood
          </a>
        </div>
      </div>
    </div>
  )
}
