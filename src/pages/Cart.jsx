import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useMenu } from '../hooks/useMenu.js'
import { CAFE_CHANNELS, ORDER_AREAS, PAYMENT_METHODS, formatRupiah } from '../utils/cafeInfo.js'
import { getFeaturedMenu } from '../utils/menu.js'
import { validateCheckout } from '../utils/validation.js'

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
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Total {totalItems} item · {formatRupiah(totalPrice)}
          </p>
        </div>
        {cartItems.length > 0 && (
          <button
            type="button"
            onClick={onClearCart}
            className="inline-flex min-h-10 items-center rounded-lg border border-red-300 px-3.5 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300"
          >
            Hapus Semua
          </button>
        )}
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <section className="space-y-6 lg:col-span-7" aria-label="Daftar item pesanan">
          {cartItems.length === 0 ? (
            <div className="rounded-xl border border-neutral-200 p-6 text-sm dark:border-neutral-800">
              <p>Keranjang pesanan Anda masih kosong.</p>
              <Link
                to="/products"
                className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-neutral-900 px-4 text-sm font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900"
              >
                Pilih Menu Sekarang
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {cartItems.map(item => (
                <li
                  key={item.cartKey}
                  className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-semibold">
                        {item.name}
                        {item.variant ? ` (${item.variant})` : ''}
                      </h2>
                      <p className="text-xs text-neutral-500">
                        {item.category} · {formatRupiah(item.price)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartKey, -1)}
                        aria-label={`Kurangi jumlah ${item.name}`}
                        className="inline-flex min-h-9 min-w-9 items-center justify-center rounded border border-neutral-300 text-sm font-bold dark:border-neutral-700"
                      >
                        -
                      </button>
                      <span className="min-w-6 text-center text-sm font-semibold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartKey, 1)}
                        aria-label={`Tambah jumlah ${item.name}`}
                        className="inline-flex min-h-9 min-w-9 items-center justify-center rounded border border-neutral-300 text-sm font-bold dark:border-neutral-700"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <input
                      type="text"
                      value={item.note}
                      onChange={event => onUpdateNote(item.cartKey, event.target.value)}
                      placeholder="Tambahkan catatan item..."
                      aria-label={`Catatan untuk ${item.name}`}
                      className="min-h-9 flex-1 rounded border border-neutral-300 px-2.5 text-xs dark:border-neutral-700 dark:bg-neutral-950"
                    />
                    <span className="text-sm font-semibold">
                      {formatRupiah(item.price * item.qty)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {quickRecommendations.length > 0 && (
            <div className="space-y-3 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">Tambah Menu Lainnya</h2>
                <Link to="/products" className="text-xs underline underline-offset-4">
                  Lihat Katalog
                </Link>
              </div>
              <ul className="grid gap-3 sm:grid-cols-3">
                {quickRecommendations.map(item => (
                  <li
                    key={item.id}
                    className="flex flex-col justify-between rounded-lg border border-neutral-200 p-3 dark:border-neutral-800"
                  >
                    <div>
                      <p className="text-xs font-semibold">{item.name}</p>
                      <p className="mt-0.5 text-xs text-neutral-500">{formatRupiah(item.price)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item, item.variants?.[0] ?? '', '')}
                      className="mt-2 inline-flex min-h-9 items-center justify-center rounded border border-neutral-300 px-2 text-xs font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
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
            className="space-y-5 rounded-xl border border-neutral-200 p-5 dark:border-neutral-800"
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
                className="mt-1.5 min-h-11 w-full rounded-lg border border-neutral-300 px-3 text-sm dark:border-neutral-700 dark:bg-neutral-950"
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
                          ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900'
                          : 'border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800'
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
                            ? 'cursor-not-allowed border-neutral-200 bg-neutral-100 text-neutral-400 line-through dark:border-neutral-800 dark:bg-neutral-900'
                            : isSelected
                              ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900'
                              : 'border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800'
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
                          ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900'
                          : 'border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{method.label}</span>
                      <span className="mt-0.5 block text-xs opacity-80">{method.description}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <div className="flex items-center justify-between text-base font-bold">
                <span>Total Pembayaran</span>
                <span>{formatRupiah(totalPrice)}</span>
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
                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-semibold text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900"
              >
                Konfirmasi &amp; Buat Pesanan
              </button>
              <a
                href={CAFE_CHANNELS.gofood}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-emerald-600 px-4 text-sm font-medium text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300"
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
