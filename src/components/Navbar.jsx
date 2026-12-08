import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useTheme } from '../hooks/useTheme.js'

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/products', label: 'Menu' },
  { to: '/about', label: 'Tentang' },
  { to: '/contact', label: 'Kontak' },
]

export default function Navbar() {
  const { totalItems, activeOrder } = useCart()
  const { darkMode, toggleDarkMode, isDrawerOpen, toggleDrawer, closeDrawer } = useTheme()

  return (
    <header className="sticky top-0 z-30 border-b border-ink-muted/20 bg-surface-card/95 backdrop-blur dark:border-white/10 dark:bg-surface-dark-card/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="text-base font-bold tracking-tight text-brand-primary dark:text-brand-secondary">
          Cafe Jawara
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-2 md:flex">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="inline-flex min-h-11 items-center rounded px-3 text-sm underline-offset-4 hover:text-brand-secondary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:font-semibold aria-[current=page]:text-brand-secondary aria-[current=page]:underline"
            >
              {label}
            </NavLink>
          ))}
          {activeOrder && (
            <NavLink
              to="/order-status"
              className="inline-flex min-h-11 items-center rounded px-3 text-sm underline-offset-4 hover:text-brand-secondary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:font-semibold aria-[current=page]:text-brand-secondary aria-[current=page]:underline"
            >
              Status Pesanan
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="inline-flex min-h-11 items-center rounded border border-ink-muted/30 px-3 text-xs font-medium hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
          >
            {darkMode ? 'Terang' : 'Gelap'}
          </button>

          <Link
            to="/cart"
            className="inline-flex min-h-11 items-center gap-2 rounded bg-brand-primary px-3.5 text-sm font-medium text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
          >
            <span>Pesan Sekarang</span>
            <span
              aria-label={`${totalItems} item di keranjang`}
              className="inline-flex min-w-5 items-center justify-center rounded-full bg-surface-card px-1.5 py-0.5 text-xs font-semibold text-brand-primary dark:bg-surface-dark dark:text-[#f5efe6]"
            >
              {totalItems}
            </span>
          </Link>

          <button
            type="button"
            onClick={toggleDrawer}
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Buka menu navigasi"
            className="inline-flex min-h-11 items-center rounded border border-ink-muted/30 px-3 text-sm md:hidden dark:border-white/15"
          >
            {isDrawerOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </div>

      {isDrawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-ink-muted/20 bg-surface-card px-4 py-3 md:hidden dark:border-white/10 dark:bg-surface-dark-card"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={closeDrawer}
                className="inline-flex min-h-11 items-center rounded px-3 text-sm aria-[current=page]:bg-brand-secondary/15 aria-[current=page]:font-semibold aria-[current=page]:text-brand-primary dark:aria-[current=page]:bg-brand-secondary/20 dark:aria-[current=page]:text-brand-secondary"
              >
                {label}
              </NavLink>
            ))}
            {activeOrder && (
              <NavLink
                to="/order-status"
                onClick={closeDrawer}
                className="inline-flex min-h-11 items-center rounded px-3 text-sm aria-[current=page]:bg-brand-secondary/15 aria-[current=page]:font-semibold aria-[current=page]:text-brand-primary dark:aria-[current=page]:bg-brand-secondary/20 dark:aria-[current=page]:text-brand-secondary"
              >
                Status Pesanan ({activeOrder.orderCode})
              </NavLink>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
