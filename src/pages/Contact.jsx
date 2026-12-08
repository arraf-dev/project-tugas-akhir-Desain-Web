import { useMemo } from 'react'
import { useCart } from '../hooks/useCart.js'
import { useFeedbackForm } from '../hooks/useFeedbackForm.js'
import { useOperationalStatus } from '../hooks/useOperationalStatus.js'
import { CAFE_CHANNELS, CAFE_INFO, getSeatAvailability } from '../utils/cafeInfo.js'

export default function Contact() {
  const { tablesData } = useCart()
  const operationalStatus = useOperationalStatus()
  const seatAvailability = useMemo(() => getSeatAvailability(tablesData), [tablesData])

  const {
    feedbackForm,
    errors,
    touched,
    isSubmitted,
    lastSubmittedName,
    onChangeFeedback,
    onBlurFeedback,
    onSubmitFeedback,
  } = useFeedbackForm()

  function fieldBorderClass(field) {
    if (!touched[field]) return 'border-neutral-300 dark:border-neutral-700'
    return errors[field]
      ? 'border-red-500 focus:outline-red-500'
      : 'border-emerald-500 focus:outline-emerald-500'
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold sm:text-3xl">Kontak &amp; Lokasi FT UNY</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Temukan informasi kunjungan, kanal pemesanan resmi, atau sampaikan kritik dan saran Anda.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <section className="space-y-5 lg:col-span-5" aria-label="Informasi kunjungan">
          <div className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800">
            <h2 className="text-lg font-semibold">{CAFE_INFO.name}</h2>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{CAFE_INFO.address}</p>
            <p className="mt-3 text-sm">
              Jam Buka: <strong>{operationalStatus.hoursLabel}</strong> ({operationalStatus.statusLabel})
            </p>
            <p className="mt-1 text-sm">
              Kursi Kosong: Indoor <strong>{seatAvailability.indoor.available}/{seatAvailability.indoor.total}</strong> ·
              Semi-Outdoor <strong>{seatAvailability.semiOutdoor.available}/{seatAvailability.semiOutdoor.total}</strong>
            </p>
            <p className="mt-1 text-sm">
              WhatsApp: <strong>{CAFE_CHANNELS.whatsappDisplay}</strong> · Instagram:{' '}
              <strong>{CAFE_CHANNELS.instagramHandle}</strong>
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={CAFE_CHANNELS.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center rounded-lg border border-neutral-300 px-3.5 text-xs font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
              >
                Google Maps
              </a>
              <a
                href={CAFE_CHANNELS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center rounded-lg border border-emerald-600 px-3.5 text-xs font-medium text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300"
              >
                WhatsApp
              </a>
              <a
                href={CAFE_CHANNELS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center rounded-lg border border-neutral-300 px-3.5 text-xs font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
              >
                Instagram
              </a>
              <a
                href={CAFE_CHANNELS.gofood}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center rounded-lg border border-neutral-300 px-3.5 text-xs font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
              >
                GoFood
              </a>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7" aria-label="Form kritik dan saran">
          <form
            onSubmit={onSubmitFeedback}
            noValidate
            className="space-y-4 rounded-xl border border-neutral-200 p-6 dark:border-neutral-800"
          >
            <h2 className="text-lg font-bold">Form Kritik dan Saran</h2>

            {isSubmitted && (
              <p
                role="status"
                className="rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
              >
                Terima kasih{lastSubmittedName ? `, ${lastSubmittedName}` : ''}! Kritik dan saran Anda telah dicatat.
              </p>
            )}

            <div>
              <label htmlFor="feedback-name" className="block text-sm font-medium">
                Nama <span className="text-red-600">*</span>
              </label>
              <input
                id="feedback-name"
                type="text"
                value={feedbackForm.name}
                onChange={event => onChangeFeedback('name', event.target.value)}
                onBlur={() => onBlurFeedback('name')}
                aria-invalid={Boolean(touched.name && errors.name)}
                placeholder="Minimal 2 karakter"
                className={`mt-1.5 min-h-11 w-full rounded-lg border px-3 text-sm dark:bg-neutral-950 ${fieldBorderClass('name')}`}
              />
              {touched.name && errors.name && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.name}
                </p>
              )}
              {touched.name && !errors.name && (
                <p className="mt-1 text-xs text-emerald-600">Nama valid.</p>
              )}
            </div>

            <div>
              <label htmlFor="feedback-email" className="block text-sm font-medium">
                Email <span className="text-red-600">*</span>
              </label>
              <input
                id="feedback-email"
                type="email"
                value={feedbackForm.email}
                onChange={event => onChangeFeedback('email', event.target.value)}
                onBlur={() => onBlurFeedback('email')}
                aria-invalid={Boolean(touched.email && errors.email)}
                placeholder="nama@email.com"
                className={`mt-1.5 min-h-11 w-full rounded-lg border px-3 text-sm dark:bg-neutral-950 ${fieldBorderClass('email')}`}
              />
              {touched.email && errors.email && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.email}
                </p>
              )}
              {touched.email && !errors.email && (
                <p className="mt-1 text-xs text-emerald-600">Format email valid.</p>
              )}
            </div>

            <div>
              <label htmlFor="feedback-message" className="block text-sm font-medium">
                Kritik &amp; Saran <span className="text-red-600">*</span>
              </label>
              <textarea
                id="feedback-message"
                rows={4}
                value={feedbackForm.message}
                onChange={event => onChangeFeedback('message', event.target.value)}
                onBlur={() => onBlurFeedback('message')}
                aria-invalid={Boolean(touched.message && errors.message)}
                placeholder="Tuliskan pengalaman, kritik, atau saran Anda (minimal 10 karakter)..."
                className={`mt-1.5 w-full rounded-lg border p-3 text-sm dark:bg-neutral-950 ${fieldBorderClass('message')}`}
              />
              {touched.message && errors.message && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.message}
                </p>
              )}
              {touched.message && !errors.message && (
                <p className="mt-1 text-xs text-emerald-600">Pesan valid.</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-lg bg-neutral-900 px-5 text-sm font-semibold text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900"
            >
              Kirim Kritik &amp; Saran
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}
