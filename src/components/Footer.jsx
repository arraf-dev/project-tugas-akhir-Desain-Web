import { Link } from 'react-router-dom'
import { CAFE_CHANNELS, CAFE_INFO } from '../utils/cafeInfo.js'

export default function Footer() {
  return (
    <footer className="mb-4 mx-auto w-[calc(100%-1.5rem)] max-w-6xl rounded-full border border-white/70 bg-surface-card/95 text-ink-primary print:hidden dark:border-white/10 dark:bg-surface-dark-card/95 dark:text-[#FBF9F6] sm:w-[calc(100%-2.5rem)]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-semibold text-brand-primary dark:text-brand-secondary">{CAFE_INFO.name}</p>
          <p className="text-ink-muted dark:text-[#b5a8a0]">
            Jam Operasional: {CAFE_INFO.hoursLabel} · PBL Desain Web UNY
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/products" className="hover:text-brand-secondary hover:underline">Menu</Link>
          <Link to="/about" className="hover:text-brand-secondary hover:underline">Tentang</Link>
          <Link to="/contact" className="hover:text-brand-secondary hover:underline">Kontak</Link>
          <a
            href={CAFE_CHANNELS.gofood}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-secondary hover:underline"
          >
            GoFood
          </a>
        </div>
      </div>
    </footer>
  )
}
