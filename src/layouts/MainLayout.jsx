import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import FloatingChatBarista from '../components/FloatingChatBarista.jsx'
import { useTheme } from '../hooks/useTheme.js'

export default function MainLayout() {
  const { pathname } = useLocation()
  const { closeDrawer } = useTheme()

  useEffect(() => {
    closeDrawer()
  }, [pathname, closeDrawer])

  return (
    <div className="flex min-h-screen flex-col bg-surface-light text-ink-primary transition-colors dark:bg-surface-dark dark:text-stone-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      {pathname !== '/' && <Footer />}
      <FloatingChatBarista />
    </div>
  )
}
