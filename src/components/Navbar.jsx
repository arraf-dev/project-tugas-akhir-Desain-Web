import { useEffect, useState } from 'react'
import { RiCloseLine, RiMenuLine, RiSunFill, RiMoonFill } from 'react-icons/ri'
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
  const [isFloating, setIsFloating] = useState(false)

  useEffect(() => {
    const updatePosition = () => setIsFloating(window.scrollY > 80)

    updatePosition()
    window.addEventListener('scroll', updatePosition, { passive: true })
    return () => window.removeEventListener('scroll', updatePosition)
  }, [])

  const getLinkClass = ({ isActive }) =>
    [
      'rounded-full px-4 py-2 text-sm font-medium transition-colors',
      isActive
        ? 'bg-brand-primary text-white'
        : 'text-ink-primary hover:bg-black/5 dark:text-stone-200 dark:hover:bg-white/10'
    ].join(' ')

  return (
    <div className="relative z-30 min-h-[70px] px-3 pt-4 sm:min-h-[78px] sm:px-5">
      <header className={`mx-auto w-full max-w-6xl rounded-full border border-white/70 bg-surface-card/95 dark:border-white/10 dark:bg-surface-dark-card/95 ${
        isFloating ? 'fixed inset-x-3 top-4 w-auto sm:inset-x-5' : 'sticky top-4'
      }`}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-2 py-2 sm:gap-4 sm:px-4">
        <Link to="/" className="flex shrink-0 items-center gap-2 text-sm font-bold tracking-tight text-ink-primary dark:text-white sm:gap-3 sm:text-base">
          <img
            src="/images/logo.webp"
            alt=""
            className="size-9 rounded-full bg-white object-contain sm:size-10"
          />
          Cafe Jawara
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={getLinkClass}
            >
              {label}
            </NavLink>
          ))}
          {activeOrder && (
            <NavLink
              to="/order-status"
              className="inline-flex min-h-11 items-center rounded px-3 text-sm underline-offset-4 hover:text-brand-secondary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:font-semibold aria-[current=page]:text-brand-primary aria-[current=page]:underline"
            >
              Status Pesanan
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm text-ink-muted hover:bg-black/5 sm:size-10 dark:text-stone-300 dark:hover:bg-white/10"
          >
            {darkMode ? <RiSunFill aria-hidden="true" className="size-4"/> : <RiMoonFill aria-hidden="true" className="size-4"/>}
          </button>

          <Link
            to="/cart"
            aria-label={`Pesan Sekarang, ${totalItems} item di keranjang`}
            className="hidden min-h-10 shrink-0 items-center rounded-full bg-brand-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90 md:inline-flex"
          >
            Pesan Sekarang
          </Link>

          <button
            type="button"
            onClick={toggleDrawer}
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isDrawerOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-ful text-ink-primary hover:bg-black/5 md:hidden dark:text-white dark:hover:bg-white/10"
          >
            {isDrawerOpen
              ? <RiCloseLine aria-hidden="true" className="size-6" />
              : <RiMenuLine aria-hidden="true" className="size-6" />}
          </button>
        </div>
      </div>

      {isDrawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-ink-muted/10 bg-surface-card px-4 py-3 shadow-lg shadow-black/10 md:hidden dark:border-white/10 dark:bg-surface-dark-card"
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
          <Link
            to="/cart"
            onClick={closeDrawer}
            aria-label={`Pesan Sekarang, ${totalItems} item di keranjang`}
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-brand-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-primary/90 md:hidden"
          >
            Pesan Sekarang
          </Link>
        </div>
      )}
      </header>
    </div>
  )
}
