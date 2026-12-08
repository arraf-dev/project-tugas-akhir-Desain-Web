import { Link } from 'react-router-dom'
import { useOrderStatusTimer } from '../hooks/useOrderStatusTimer.js'
import { CAFE_INFO, ORDER_STATUS_STEPS, formatRupiah } from '../utils/cafeInfo.js'

export default function OrderStatus() {
  const { activeOrder, currentStep, setOrderStatusStep, onPrintReceipt } = useOrderStatusTimer()

  if (!activeOrder) {
    return (
      <section className="mx-auto max-w-xl rounded-xl border border-ink-muted/20 bg-surface-card p-8 text-center dark:border-white/10 dark:bg-surface-dark-card">
        <h1 className="text-2xl font-bold">Belum Ada Pesanan Aktif</h1>
        <p className="mt-2 text-sm text-ink-muted dark:text-[#b5a8a0]">
          Silakan pilih menu terlebih dahulu di katalog untuk membuat pesanan meja atau pick-up kasir.
        </p>
        <Link
          to="/products"
          className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
        >
          Lihat Menu Cafe Jawara
        </Link>
      </section>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <section className="rounded-xl border border-ink-muted/20 bg-surface-card p-6 dark:border-white/10 dark:bg-surface-dark-card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-brand-secondary uppercase">Kode Pesanan</p>
            <h1 className="mt-1 text-2xl font-bold">{activeOrder.orderCode}</h1>
            <p className="mt-1 text-sm text-ink-muted dark:text-[#b5a8a0]">
              Pemesan: <strong>{activeOrder.customerName}</strong> · Lokasi:{' '}
              <strong>{activeOrder.tableLabel}</strong>
            </p>
          </div>
          <div className="rounded-lg bg-surface-light px-4 py-2 text-center dark:bg-surface-dark">
            <p className="text-xs text-ink-muted dark:text-[#b5a8a0]">Nomor Antrean</p>
            <p className="text-xl font-bold text-brand-primary dark:text-brand-secondary">{activeOrder.queueNumber}</p>
            <p className="text-xs text-ink-muted dark:text-[#b5a8a0]">Estimasi {CAFE_INFO.estimatedPrepMinutes}</p>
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
                    ? 'border-brand-primary bg-brand-primary text-white dark:border-brand-secondary dark:bg-brand-secondary dark:text-surface-dark'
                    : 'border-ink-muted/20 text-ink-muted dark:border-white/10 dark:text-[#b5a8a0]'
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
              className="rounded border border-ink-muted/30 px-2.5 py-1 text-xs hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
            >
              Simulasi Tahap {stepItem.step}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-ink-muted/20 bg-surface-card p-6 dark:border-white/10 dark:bg-surface-dark-card">
        <h2 className="text-lg font-bold">Rincian Struk Pesanan</h2>
        <p className="mt-1 text-xs text-ink-muted dark:text-[#b5a8a0]">
          Metode Pembayaran: {activeOrder.paymentMethod} · Waktu:{' '}
          {new Date(activeOrder.createdAt).toLocaleString('id-ID')}
        </p>

        <ul className="mt-4 divide-y divide-ink-muted/20 dark:divide-white/10">
          {activeOrder.items.map(item => (
            <li key={item.cartKey} className="flex items-start justify-between gap-4 py-3 text-sm">
              <div>
                <p className="font-medium">
                  {item.qty}x {item.name}
                  {item.variant ? ` (${item.variant})` : ''}
                </p>
                {item.note && (
                  <p className="text-xs text-ink-muted dark:text-[#b5a8a0]">Catatan: {item.note}</p>
                )}
              </div>
              <p className="font-semibold text-brand-primary dark:text-brand-secondary">{formatRupiah(item.price * item.qty)}</p>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between border-t border-ink-muted/20 pt-4 text-base font-bold dark:border-white/10">
          <span>Total</span>
          <span className="text-brand-primary dark:text-brand-secondary">{formatRupiah(activeOrder.totalPrice)}</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <button
            type="button"
            onClick={onPrintReceipt}
            className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
          >
            Unduh / Cetak Struk
          </button>
          <Link
            to="/products"
            className="inline-flex min-h-11 items-center rounded-lg border border-ink-muted/30 px-5 text-sm font-medium hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
          >
            Pesan Menu Tambahan
          </Link>
        </div>
      </section>
    </div>
  )
}
