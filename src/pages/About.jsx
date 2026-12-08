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
        <p className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
          Profil Usaha
        </p>
        <h1 className="text-2xl font-bold sm:text-3xl">Tentang {CAFE_INFO.name}</h1>
        <p className="max-w-3xl text-sm text-neutral-600 sm:text-base dark:text-neutral-300">
          {CAFE_INFO.story}
        </p>
      </section>

      <section aria-label="Keunggulan Cafe Jawara">
        <h2 className="text-lg font-semibold">Highlight Fasilitas</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {CAFE_FACILITIES.map(facility => (
            <li
              key={facility.id}
              className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800"
            >
              <h3 className="font-bold">{facility.title}</h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                {facility.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-neutral-200 p-6 dark:border-neutral-800">
        <h2 className="text-lg font-semibold">Lokasi &amp; Ketersediaan Saat Ini</h2>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{CAFE_INFO.address}</p>
        <p className="mt-1 text-sm">
          Status: <strong>{operationalStatus.statusLabel}</strong> ({operationalStatus.hoursLabel}) ·
          Meja kosong: <strong>{seatAvailability.totalAvailable}/{seatAvailability.totalSeats}</strong>
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex min-h-11 items-center rounded-lg bg-neutral-900 px-4 text-sm font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900"
          >
            Kirim Kritik &amp; Saran
          </Link>
          <a
            href={CAFE_CHANNELS.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg border border-neutral-300 px-4 text-sm font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            Buka di Google Maps
          </a>
        </div>
      </section>
    </div>
  )
}
