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
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="text-base font-bold tracking-tight">
          Cafe Jawara
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-2 md:flex">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="inline-flex min-h-11 items-center rounded px-3 text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:font-semibold aria-[current=page]:underline"
            >
              {label}
            </NavLink>
          ))}
          {activeOrder && (
            <NavLink
              to="/order-status"
              className="inline-flex min-h-11 items-center rounded px-3 text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:font-semibold aria-[current=page]:underline"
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
            className="inline-flex min-h-11 items-center rounded border border-neutral-300 px-3 text-xs font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            {darkMode ? 'Terang' : 'Gelap'}
          </button>

          <Link
            to="/cart"
            className="inline-flex min-h-11 items-center gap-2 rounded bg-neutral-900 px-3.5 text-sm font-medium text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
          >
            <span>Pesan Sekarang</span>
            <span
              aria-label={`${totalItems} item di keranjang`}
              className="inline-flex min-w-5 items-center justify-center rounded-full bg-white px-1.5 py-0.5 text-xs font-semibold text-neutral-900 dark:bg-neutral-900 dark:text-white"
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
            className="inline-flex min-h-11 items-center rounded border border-neutral-300 px-3 text-sm md:hidden dark:border-neutral-700"
          >
            {isDrawerOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </div>

      {isDrawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-neutral-200 bg-white px-4 py-3 md:hidden dark:border-neutral-800 dark:bg-neutral-950"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={closeDrawer}
                className="inline-flex min-h-11 items-center rounded px-3 text-sm aria-[current=page]:bg-neutral-100 aria-[current=page]:font-semibold dark:aria-[current=page]:bg-neutral-800"
              >
                {label}
              </NavLink>
            ))}
            {activeOrder && (
              <NavLink
                to="/order-status"
                onClick={closeDrawer}
                className="inline-flex min-h-11 items-center rounded px-3 text-sm aria-[current=page]:bg-neutral-100 aria-[current=page]:font-semibold dark:aria-[current=page]:bg-neutral-800"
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
