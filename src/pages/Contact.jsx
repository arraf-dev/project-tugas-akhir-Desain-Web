import { useMemo } from 'react'
import { useCart } from '../hooks/useCart.js'
import { useFeedbackForm } from '../hooks/useFeedbackForm.js'
import { useOperationalStatus } from '../hooks/useOperationalStatus.js'
import { CAFE_CHANNELS, CAFE_INFO, getSeatAvailability } from '../utils/cafeInfo.js'
import { RiWhatsappLine, RiInstagramLine, RiCupFill, RiArrowRightLine, RiArrowRightUpLine  } from 'react-icons/ri'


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
    if (!touched[field]) return 'border-ink-muted/30 dark:border-white/15'
    return errors[field]
      ? 'border-red-500 focus:outline-red-500'
      : 'border-brand-accent focus:outline-brand-accent'
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold sm:text-3xl">Kontak &amp; Lokasi FT UNY</h1>
        <p className="text-sm text-ink-muted dark:text-[#b5a8a0]">
          Temukan informasi kunjungan, kanal pemesanan resmi, atau sampaikan kritik dan saran Anda.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <section className="space-y-5 lg:col-span-5" aria-label="Informasi kunjungan">
          <div className="rounded-xl border border-ink-muted/20 bg-surface-card p-5 dark:border-white/10 dark:bg-surface-dark-card">
            <h2 className="text-lg font-semibold text-brand-primary dark:text-brand-secondary">{CAFE_INFO.name}</h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-ink-muted/15 dark:border-white/10">
              <iframe
                title="Peta lokasi Cafe Jawara FT UNY"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3521.8834885966544!2d110.38654373211995!3d-7.7706727745710396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a590014fdfecd%3A0x3830598bb8ad3b16!2sCafe%20Jawara%20FT%20UNY!5e0!3m2!1sid!2sid!4v1796817774805!5m2!1sid!2sid"
                width="640"
                height="160"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="block aspect-video w-full border-0"
              />
            </div>
            <div className="mt-4">
              <p className="text-sm text-ink-muted dark:text-[#b5a8a0]">{CAFE_INFO.address}</p>
              <p className="mt-3 text-sm">
                Jam Buka: <strong>{operationalStatus.hoursLabel}</strong> ({operationalStatus.statusLabel})
              </p>
              <p className="mt-1 text-sm">
                Kursi Kosong: Indoor <strong>{seatAvailability.indoor.available}/{seatAvailability.indoor.total}</strong> ·
                Semi-Outdoor <strong>{seatAvailability.semiOutdoor.available}/{seatAvailability.semiOutdoor.total}</strong>
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={CAFE_CHANNELS.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center rounded-lg text-white bg-brand-primary px-3.5 text-xs font-medium hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-ink-primary dark:hover:bg-brand-secondary/90"
                >
                  Buka di Google Maps <RiArrowRightUpLine className="ml-1 inline-block" />
                </a>
                <a
                  href={CAFE_CHANNELS.gofood}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center rounded-lg bg-brand-accent text-white px-3.5 text-xs font-semibold hover:bg-brand-accent/80 dark:border-white/15 dark:hover:bg-white/10"
                >
                  GoFood
                </a>
                <a
                  href={CAFE_CHANNELS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center rounded-lg border border-ink-muted/30 px-3.5 text-xl font-medium hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
                >
                  <RiWhatsappLine className="ml-1 inline-block" />
                </a>
                <a
                  href={CAFE_CHANNELS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center rounded-lg border border-ink-muted/30 px-3.5 text-xl font-medium hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
                >
                  <RiInstagramLine className="ml-1 inline-block" />
                </a>
                
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7" aria-label="Form kritik dan saran">
          <form
          onSubmit={onSubmitFeedback}
          noValidate
          className="space-y-4 rounded-xl border border-ink-muted/20 bg-surface-card p-6 dark:border-white/10 dark:bg-surface-dark-card"
        >
          <h2 className="text-lg font-bold">Form Kritik dan Saran</h2>

          {isSubmitted && (
            <p
              role="status"
              className="rounded-lg bg-brand-accent/15 p-3 text-sm font-medium text-brand-accent dark:bg-brand-accent/30 dark:text-[#8fd9bf]"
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
              className={`mt-1.5 min-h-11 w-full rounded-lg border bg-surface-card px-3 text-sm dark:bg-surface-dark ${fieldBorderClass('name')}`}
            />
            {touched.name && errors.name && (
              <p role="alert" className="mt-1 text-xs text-red-600">
                {errors.name}
              </p>
            )}
            {touched.name && !errors.name && (
              <p className="mt-1 text-xs text-brand-accent dark:text-[#8fd9bf]">Nama valid.</p>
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
              className={`mt-1.5 min-h-11 w-full rounded-lg border bg-surface-card px-3 text-sm dark:bg-surface-dark ${fieldBorderClass('email')}`}
            />
            {touched.email && errors.email && (
              <p role="alert" className="mt-1 text-xs text-red-600">
                {errors.email}
              </p>
            )}
            {touched.email && !errors.email && (
              <p className="mt-1 text-xs text-brand-accent dark:text-[#8fd9bf]">Format email valid.</p>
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
              className={`mt-1.5 w-full rounded-lg border bg-surface-card p-3 text-sm dark:bg-surface-dark ${fieldBorderClass('message')}`}
            />
            {touched.message && errors.message && (
              <p role="alert" className="mt-1 text-xs text-red-600">
                {errors.message}
              </p>
            )}
            {touched.message && !errors.message && (
              <p className="mt-1 text-xs text-brand-accent dark:text-[#8fd9bf]">Pesan valid.</p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
          >
            Kirim Kritik &amp; Saran
          </button>
          </form>
        </section>
      </div>
    </div>
  )
}
