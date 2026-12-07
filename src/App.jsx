import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Products from './pages/Products.jsx'
import Contact from './pages/Contact.jsx'

const MoodBrew = lazy(() => import('./pages/MoodBrew.jsx'))

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="contact" element={<Contact />} />
        <Route path="mood-brew" element={<Suspense fallback={<p role="status">Memuat Mood Brew…</p>}><MoodBrew /></Suspense>} />
        <Route path="*" element={<h1 className="text-2xl font-semibold">Halaman tidak ditemukan</h1>} />
      </Route>
    </Routes>
  )
}
