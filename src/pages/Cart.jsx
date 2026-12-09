import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useMenu } from '../hooks/useMenu.js'
import { CAFE_CHANNELS, ORDER_AREAS, PAYMENT_METHODS, formatRupiah } from '../utils/cafeInfo.js'
import { getFeaturedMenu, resolveAssetUrl } from '../utils/menu.js'
import { validateCheckout } from '../utils/validation.js'

function CartItemImage({ item }) {
  const [imageError, setImageError] = useState(false)
  const imageUrl = resolveAssetUrl(item.image)

  return (
    <div className="size-16 shrink-0 overflow-hidden rounded-2xl bg-surface-light sm:size-24 dark:bg-surface-dark">
      {imageUrl && !imageError ? (
        <img
          src={imageUrl}
          alt={item.name}
          loading="lazy"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center px-2 text-center text-[10px] text-ink-muted dark:text-[#b5a8a0]">
          Foto menu belum tersedia
        </div>
      )}
    </div>
  )
}

export default function Cart() {
  const navigate = useNavigate()
  const {
    cartItems,
    totalItems,
    totalPrice,
    tablesData,
    onAddToCart,
    onUpdateQty,
    onUpdateNote,
    onClearCart,
    onSubmitOrder,
  } = useCart()
  const { menu } = useMenu()

  const [customerName, setCustomerName] = useState('')
  const [selectedArea, setSelectedArea] = useState('indoor')
  const [selectedTableId, setSelectedTableId] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('QRIS')
  const [checkoutErrors, setCheckoutErrors] = useState({})

  const areaTables = useMemo(
    () => tablesData.filter(table => table.area === selectedArea),
    [tablesData, selectedArea],
  )

  const quickRecommendations = useMemo(() => {
    const inCartIds = cartItems.map(item => item.menuId)
    return getFeaturedMenu(menu, inCartIds, 3)
  }, [menu, cartItems])

  function onSelectArea(area) {
    setSelectedArea(area)
    setSelectedTableId('')
    setCheckoutErrors(prev => ({ ...prev, area: '', table: '' }))
  }

  function onSelectTable(tableId) {
    const target = tablesData.find(table => table.id === tableId)
    if (!target || target.status === 'occupied') return
    setSelectedTableId(tableId)
    setCheckoutErrors(prev => ({ ...prev, table: '' }))
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault()
    const validation = validateCheckout({
      customerName,
      area: selectedArea,
      selectedTableId,
      paymentMethod,
      cartItems,
    })

    if (!validation.isValid) {
      setCheckoutErrors(validation.errors)
      return
    }

    setCheckoutErrors({})
    onSubmitOrder({
      customerName,
      area: selectedArea,
      tableId: selectedArea === 'pickup' ? null : selectedTableId,
      paymentMethod,
    })
    navigate('/order-status')
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Keranjang &amp; Pemesanan Meja</h1>
          <p className="text-sm text-ink-muted dark:text-[#b5a8a0]">
            Total {totalItems} item · <span className="font-semibold text-brand-primary dark:text-brand-secondary">{formatRupiah(totalPrice)}</span>
          </p>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <section className="space-y-6 lg:col-span-7" aria-label="Daftar item pesanan">
          {cartItems.length === 0 ? (
            <div className="rounded-xl border border-ink-muted/20 bg-surface-card p-6 text-sm dark:border-white/10 dark:bg-surface-dark-card">
              <p>Keranjang pesanan Anda masih kosong.</p>
              <Link
                to="/products"
                className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-4 text-sm font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
              >
                Pilih Menu Sekarang
              </Link>
            </div>
          ) : (
            <div className="rounded-2xl border border-ink-muted/20 bg-surface-card p-5 dark:border-white/10 dark:bg-surface-dark-card sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold">Daftar Pesanan Kamu</h2>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="inline-flex min-h-9 items-center rounded-lg px-2 text-xs font-medium text-ink-muted hover:bg-brand-secondary/10 hover:text-ink-primary dark:text-[#b5a8a0] dark:hover:bg-white/10 dark:hover:text-[#FBF9F6]"
                >
                  Hapus Semua
                </button>
              </div>

              <ul className="mt-4 divide-y divide-ink-muted/20 dark:divide-white/10">
                {cartItems.map(item => (
                  <li
                    key={item.cartKey}
                    className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4"
                  >
                    <CartItemImage item={item} />

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold tracking-wide text-ink-muted uppercase dark:text-[#b5a8a0]">
                            {item.category}
                          </p>
                          <h3 className="mt-0.5 font-semibold">{item.name}</h3>
                          <p className="text-sm font-semibold text-brand-primary dark:text-brand-secondary">
                            {formatRupiah(item.price)}
                          </p>
                          {item.variant && (
                            <span className="mt-2 inline-flex rounded-full bg-brand-primary px-3 py-1 text-[11px] font-medium text-white dark:bg-brand-secondary dark:text-surface-dark">
                              {item.variant}
                            </span>
                          )}
                        </div>

                        <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink-muted/20 p-1 dark:border-white/10">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, -1)}
                            aria-label={`Kurangi jumlah ${item.name}`}
                            className="inline-flex size-7 items-center justify-center rounded-full bg-surface-light text-sm font-bold hover:bg-brand-secondary/15 dark:bg-surface-dark dark:hover:bg-white/10"
                          >
                            −
                          </button>
                          <span className="min-w-5 text-center text-xs font-semibold">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, 1)}
                            aria-label={`Tambah jumlah ${item.name}`}
                            className="inline-flex size-7 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={item.note}
                          onChange={event => onUpdateNote(item.cartKey, event.target.value)}
                          placeholder="Catatan untuk menu ini..."
                          aria-label={`Catatan untuk ${item.name}`}
                          className="min-h-10 min-w-0 flex-1 rounded-full border border-ink-muted/25 bg-surface-card px-3.5 text-xs dark:border-white/15 dark:bg-surface-dark"
                        />
                        <span className="whitespace-nowrap text-sm font-semibold text-brand-primary dark:text-brand-secondary">
                          {formatRupiah(item.price * item.qty)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {quickRecommendations.length > 0 && (
            <div className="space-y-3 rounded-xl border border-ink-muted/20 bg-surface-card p-4 dark:border-white/10 dark:bg-surface-dark-card">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">Tambah Menu Lainnya</h2>
                <Link to="/products" className="text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-secondary dark:text-brand-secondary">
                  Lihat Katalog
                </Link>
              </div>
              <ul className="grid gap-3 sm:grid-cols-3">
                {quickRecommendations.map(item => (
                  <li
                    key={item.id}
                    className="flex flex-col justify-between rounded-lg border border-ink-muted/20 bg-surface-light p-3 dark:border-white/10 dark:bg-surface-dark"
                  >
                    <div>
                      <p className="text-xs font-semibold">{item.name}</p>
                      <p className="mt-0.5 text-xs text-ink-muted dark:text-[#b5a8a0]">{formatRupiah(item.price)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item, item.variants?.[0] ?? '', '')}
                      className="mt-2 inline-flex min-h-9 items-center justify-center rounded border border-ink-muted/30 px-2 text-xs font-medium hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
                    >
                      + Tambah
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="lg:col-span-5" aria-label="Form data pemesan dan meja">
          <form
            onSubmit={handleCheckoutSubmit}
            noValidate
            className="space-y-5 rounded-xl border border-ink-muted/20 bg-surface-card p-5 dark:border-white/10 dark:bg-surface-dark-card"
          >
            <h2 className="text-lg font-bold">Data Pemesan &amp; Meja</h2>

            <div>
              <label htmlFor="customer-name" className="block text-sm font-medium">
                Nama Pemesan <span className="text-red-600">*</span>
              </label>
              <input
                id="customer-name"
                type="text"
                value={customerName}
                onChange={event => {
                  setCustomerName(event.target.value)
                  setCheckoutErrors(prev => ({ ...prev, customerName: '' }))
                }}
                placeholder="Masukkan nama Anda"
                className="mt-1.5 min-h-11 w-full rounded-lg border border-ink-muted/30 bg-surface-card px-3 text-sm dark:border-white/15 dark:bg-surface-dark"
              />
              {checkoutErrors.customerName && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {checkoutErrors.customerName}
                </p>
              )}
            </div>

            <div>
              <p className="text-sm font-medium">Pilih Area</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {ORDER_AREAS.map(area => {
                  const isActive = selectedArea === area.key
                  return (
                    <button
                      key={area.key}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onSelectArea(area.key)}
                      className={`min-h-10 rounded-lg border px-2 text-xs font-semibold ${
                        isActive
                          ? 'border-brand-primary bg-brand-primary text-white dark:border-brand-secondary dark:bg-brand-secondary dark:text-surface-dark'
                          : 'border-ink-muted/30 hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10'
                      }`}
                    >
                      {area.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {selectedArea !== 'pickup' && (
              <div>
                <p className="text-sm font-medium">Pilih Nomor Meja</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {areaTables.map(table => {
                    const isOccupied = table.status === 'occupied'
                    const isSelected = selectedTableId === table.id
                    return (
                      <button
                        key={table.id}
                        type="button"
                        disabled={isOccupied}
                        aria-pressed={isSelected}
                        onClick={() => onSelectTable(table.id)}
                        className={`min-h-11 rounded-lg border px-2 text-xs font-semibold ${
                          isOccupied
                            ? 'cursor-not-allowed border-ink-muted/15 bg-surface-light text-ink-muted/60 line-through dark:border-white/5 dark:bg-surface-dark'
                            : isSelected
                              ? 'border-brand-primary bg-brand-primary text-white dark:border-brand-secondary dark:bg-brand-secondary dark:text-surface-dark'
                              : 'border-ink-muted/30 hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10'
                        }`}
                      >
                        {table.label}
                        <span className="block text-[10px] font-normal">
                          {isOccupied ? 'Terisi' : isSelected ? 'Dipilih' : 'Kosong'}
                        </span>
                      </button>
                    )
                  })}
                </div>
                {checkoutErrors.table && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {checkoutErrors.table}
                  </p>
                )}
              </div>
            )}

            <div>
              <p className="text-sm font-medium">Metode Pembayaran</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {PAYMENT_METHODS.map(method => {
                  const isActive = paymentMethod === method.key
                  return (
                    <button
                      key={method.key}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setPaymentMethod(method.key)}
                      className={`rounded-lg border p-3 text-left ${
                        isActive
                          ? 'border-brand-primary bg-brand-primary text-white dark:border-brand-secondary dark:bg-brand-secondary dark:text-surface-dark'
                          : 'border-ink-muted/30 hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{method.label}</span>
                      <span className="mt-0.5 block text-xs opacity-80">{method.description}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="border-t border-ink-muted/20 pt-4 dark:border-white/10">
              <div className="flex items-center justify-between text-base font-bold">
                <span>Total Pembayaran</span>
                <span className="text-brand-primary dark:text-brand-secondary">{formatRupiah(totalPrice)}</span>
              </div>
              {checkoutErrors.cart && (
                <p role="alert" className="mt-2 text-xs text-red-600">
                  {checkoutErrors.cart}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-brand-primary px-4 text-sm font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
              >
                Konfirmasi &amp; Buat Pesanan
              </button>
              <a
                href={CAFE_CHANNELS.gofood}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-brand-accent px-4 text-sm font-medium text-brand-accent hover:bg-brand-accent/10 dark:border-[#6ec4a7]/60 dark:text-[#8fd9bf]"
              >
                Atau Pesan Antar via GoFood
              </a>
            </div>
          </form>
        </section>
      </div>
    </div>
  )
}
