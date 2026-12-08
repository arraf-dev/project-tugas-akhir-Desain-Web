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
    <div className="flex min-h-screen flex-col bg-surface-light text-ink-primary dark:bg-surface-dark dark:text-[#f5efe6]">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:rounded focus:bg-surface-card focus:px-3 focus:py-2 focus:text-ink-primary dark:focus:bg-surface-dark-card dark:focus:text-[#f5efe6]"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="konten-utama" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <Outlet />
      </main>
      <Footer />
      <FloatingChatBarista />
    </div>
  )
}
