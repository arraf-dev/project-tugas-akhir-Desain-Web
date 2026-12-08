import { Link } from 'react-router-dom'
import { CAFE_CHANNELS, CAFE_INFO } from '../utils/cafeInfo.js'

export default function Footer() {
  return (
    <footer className="border-t border-ink-muted/20 bg-surface-card print:hidden dark:border-white/10 dark:bg-surface-dark-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
