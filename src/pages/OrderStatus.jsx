import { Link } from 'react-router-dom'
import { useOrderStatusTimer } from '../hooks/useOrderStatusTimer.js'
import { CAFE_INFO, ORDER_STATUS_STEPS, formatRupiah } from '../utils/cafeInfo.js'

export default function OrderStatus() {
  const { activeOrder, currentStep, setOrderStatusStep, onPrintReceipt } = useOrderStatusTimer()

  if (!activeOrder) {
    return (
      <section className="mx-auto max-w-xl rounded-xl border border-neutral-200 p-8 text-center dark:border-neutral-800">
        <h1 className="text-2xl font-bold">Belum Ada Pesanan Aktif</h1>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          Silakan pilih menu terlebih dahulu di katalog untuk membuat pesanan meja atau pick-up kasir.
        </p>
        <Link
          to="/products"
          className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-neutral-900 px-5 text-sm font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900"
        >
          Lihat Menu Cafe Jawara
        </Link>
      </section>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <section className="rounded-xl border border-neutral-200 p-6 dark:border-neutral-800">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-neutral-500 uppercase">Kode Pesanan</p>
            <h1 className="mt-1 text-2xl font-bold">{activeOrder.orderCode}</h1>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Pemesan: <strong>{activeOrder.customerName}</strong> · Lokasi:{' '}
              <strong>{activeOrder.tableLabel}</strong>
            </p>
          </div>
          <div className="rounded-lg bg-neutral-100 px-4 py-2 text-center dark:bg-neutral-900">
            <p className="text-xs text-neutral-500">Nomor Antrean</p>
            <p className="text-xl font-bold">{activeOrder.queueNumber}</p>
            <p className="text-xs text-neutral-500">Estimasi {CAFE_INFO.estimatedPrepMinutes}</p>
          </div>
        </div>

        <ol className="mt-6 grid gap-3 sm:grid-cols-3" aria-label="Progres pesanan">
          {ORDER_STATUS_STEPS.map(stepItem => {
            const isCompleted = currentStep >= stepItem.step
            const isCurrent = currentStep === stepItem.step
            return (
              <li
                key={stepItem.step}
                aria-current={isCurrent ? 'step' : undefined}
                className={`rounded-lg border p-3.5 ${
                  isCompleted
                    ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900'
                    : 'border-neutral-200 text-neutral-500 dark:border-neutral-800'
                }`}
              >
                <p className="text-xs font-semibold">Tahap {stepItem.step}</p>
                <p className="mt-0.5 text-sm font-bold">{stepItem.title}</p>
                <p className="mt-1 text-xs opacity-80">{stepItem.description}</p>
              </li>
            )
          })}
        </ol>

        <div className="mt-4 flex flex-wrap gap-2 print:hidden">
          {ORDER_STATUS_STEPS.map(stepItem => (
            <button
              key={stepItem.step}
              type="button"
              onClick={() => setOrderStatusStep(stepItem.step)}
              className="rounded border border-neutral-300 px-2.5 py-1 text-xs hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Simulasi Tahap {stepItem.step}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-neutral-200 p-6 dark:border-neutral-800">
        <h2 className="text-lg font-bold">Rincian Struk Pesanan</h2>
        <p className="mt-1 text-xs text-neutral-500">
          Metode Pembayaran: {activeOrder.paymentMethod} · Waktu:{' '}
          {new Date(activeOrder.createdAt).toLocaleString('id-ID')}
        </p>

        <ul className="mt-4 divide-y divide-neutral-200 dark:divide-neutral-800">
          {activeOrder.items.map(item => (
            <li key={item.cartKey} className="flex items-start justify-between gap-4 py-3 text-sm">
              <div>
                <p className="font-medium">
                  {item.qty}x {item.name}
                  {item.variant ? ` (${item.variant})` : ''}
                </p>
                {item.note && (
                  <p className="text-xs text-neutral-500">Catatan: {item.note}</p>
                )}
              </div>
              <p className="font-semibold">{formatRupiah(item.price * item.qty)}</p>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-4 text-base font-bold dark:border-neutral-800">
          <span>Total</span>
          <span>{formatRupiah(activeOrder.totalPrice)}</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <button
            type="button"
            onClick={onPrintReceipt}
            className="inline-flex min-h-11 items-center rounded-lg bg-neutral-900 px-5 text-sm font-semibold text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900"
          >
            Unduh / Cetak Struk
          </button>
          <Link
            to="/products"
            className="inline-flex min-h-11 items-center rounded-lg border border-neutral-300 px-5 text-sm font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            Pesan Menu Tambahan
          </Link>
        </div>
      </section>
    </div>
  )
}
