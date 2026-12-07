import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import MenuList from '../../components/MenuList.jsx'

export default function MenuResults({ preference }) {
  const heading = useRef(null)
  useEffect(() => { heading.current.focus({ preventScroll: false }) }, [])

  return (
    <section className="brew-results" aria-label="Rekomendasi menu" aria-live="polite">
      <h2 ref={heading} tabIndex={-1}>Rekomendasi untukmu</h2>
      <MenuList preference={preference} />
      <Link to="/products" className="brew-link">Lihat menu <span aria-hidden="true">→</span></Link>
    </section>
  )
}
