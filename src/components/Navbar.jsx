import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/about', label: 'Tentang' },
  { to: '/products', label: 'Produk' },
  { to: '/mood-brew', label: 'Mood Brew' },
  { to: '/contact', label: 'Kontak' },
]

export default function Navbar() {
  return (
    <header className="border-b border-neutral-200">
      <nav aria-label="Navigasi utama" className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-1 gap-y-1 px-4 py-2 sm:gap-x-4 sm:px-6">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className="inline-flex min-h-11 items-center rounded px-2 text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:font-semibold aria-[current=page]:underline"
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
