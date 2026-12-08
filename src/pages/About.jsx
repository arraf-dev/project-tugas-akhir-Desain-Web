import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useOperationalStatus } from '../hooks/useOperationalStatus.js'
import { CAFE_CHANNELS, CAFE_FACILITIES, CAFE_INFO, getSeatAvailability } from '../utils/cafeInfo.js'

export default function About() {
  const { tablesData } = useCart()
  const operationalStatus = useOperationalStatus()
  const seatAvailability = useMemo(() => getSeatAvailability(tablesData), [tablesData])

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <p className="text-xs font-semibold tracking-wider text-brand-secondary uppercase">
          Profil Usaha
        </p>
        <h1 className="text-2xl font-bold sm:text-3xl">Tentang {CAFE_INFO.name}</h1>
        <p className="max-w-3xl text-sm text-ink-muted sm:text-base dark:text-[#b5a8a0]">
          {CAFE_INFO.story}
        </p>
      </section>

      <section aria-label="Keunggulan Cafe Jawara">
        <h2 className="text-lg font-semibold">Highlight Fasilitas</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {CAFE_FACILITIES.map(facility => (
            <li
              key={facility.id}
              className="rounded-xl border border-ink-muted/20 bg-surface-card p-5 dark:border-white/10 dark:bg-surface-dark-card"
            >
              <h3 className="font-bold text-brand-primary dark:text-brand-secondary">{facility.title}</h3>
              <p className="mt-2 text-sm text-ink-muted dark:text-[#b5a8a0]">
                {facility.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-ink-muted/20 bg-surface-card p-6 dark:border-white/10 dark:bg-surface-dark-card">
        <h2 className="text-lg font-semibold">Lokasi &amp; Ketersediaan Saat Ini</h2>
        <p className="mt-2 text-sm text-ink-muted dark:text-[#b5a8a0]">{CAFE_INFO.address}</p>
        <p className="mt-1 text-sm">
          Status: <strong>{operationalStatus.statusLabel}</strong> ({operationalStatus.hoursLabel}) ·
          Meja kosong: <strong>{seatAvailability.totalAvailable}/{seatAvailability.totalSeats}</strong>
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-4 text-sm font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
          >
            Kirim Kritik &amp; Saran
          </Link>
          <a
            href={CAFE_CHANNELS.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg border border-ink-muted/30 px-4 text-sm font-medium hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
          >
            Buka di Google Maps
          </a>
        </div>
      </section>
    </div>
  )
}
