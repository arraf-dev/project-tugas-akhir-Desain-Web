import { Link } from 'react-router-dom'
import { CAFE_CHANNELS, CAFE_INFO } from '../utils/cafeInfo.js'

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 print:hidden dark:border-neutral-800 dark:bg-neutral-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold">{CAFE_INFO.name}</p>
          <p className="text-neutral-600 dark:text-neutral-400">
            Jam Operasional: {CAFE_INFO.hoursLabel} · PBL Desain Web UNY
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/products" className="hover:underline">Menu</Link>
          <Link to="/about" className="hover:underline">Tentang</Link>
          <Link to="/contact" className="hover:underline">Kontak</Link>
          <a
            href={CAFE_CHANNELS.gofood}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            GoFood
          </a>
        </div>
      </div>
    </footer>
  )
}
