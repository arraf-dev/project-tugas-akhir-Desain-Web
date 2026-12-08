import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useOperationalStatus } from '../hooks/useOperationalStatus.js'
import Footer from '../components/Footer.jsx'
import { getSeatAvailability } from '../utils/cafeInfo.js'
import { resolveAssetUrl } from '../utils/menu.js'
import { RiMapPin2Line, RiArmchairLine, RiCupFill, RiArrowRightLine, RiArrowRightUpLine  } from 'react-icons/ri'

const QUICK_MOODS = [
  { label: 'Lagi semangat', text: 'Hari ini lagi senang dan semangat nugas' },
  { label: 'Capek nugas', text: 'Lagi capek dan butuh minuman yang menenangkan' },
  { label: 'Butuh segar', text: 'Cuaca panas, pengen yang dingin dan segar' },
  { label: 'Pengen santai', text: 'Lagi santai bareng teman di kampus' },
]

export default function Home() {
  const navigate = useNavigate()
  const [moodInput, setMoodInput] = useState('')
  const { isOpen, statusLabel, hoursLabel } = useOperationalStatus()
  const { tablesData } = useCart()

  const heroBgUrl = resolveAssetUrl('images/bg-jawara.webp')
  const seatSummary = useMemo(() => getSeatAvailability(tablesData), [tablesData])

  const handleMoodSubmit = (event) => {
    event.preventDefault()
    const trimmed = moodInput.trim()
    if (!trimmed) {
      navigate('/products#mood-brew')
      return
    }
    navigate(`/products?mood=${encodeURIComponent(trimmed)}#mood-brew`)
  }

  return (
    <section
      aria-label="Beranda Cafe Jawara"
      className="home-hero bg-stone-950 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBgUrl})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-[#251812]/65"
      />

      <div className="home-hero__content">
        <Link
          to="/contact"
          className="home-hero__location group flex flex-col gap-3 rounded-2xl border border-white/80 bg-white/95 p-4 text-ink-primary shadow-xl shadow-black/20 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand-secondary hover:shadow-2xl hover:shadow-black/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:p-5 dark:border-stone-700 dark:bg-surface-dark-card/95 dark:text-stone-100 dark:hover:border-brand-secondary"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold transition-colors group-hover:text-brand-primary dark:group-hover:text-brand-secondary">
              <RiMapPin2Line className="inline-block" /> Lokasi &amp; Jam Buka
              <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:translate-x-1">
                <RiArrowRightUpLine />
              </span>
            </h2>
            <span
              data-open={isOpen}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                isOpen
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
              } home-hero__status`}
            >
              <span
                aria-hidden="true"
                className={`size-1.5 rounded-full ${isOpen ? 'bg-emerald-500' : 'bg-rose-500'}`}
              />
              {statusLabel} ({hoursLabel})
            </span>
          </div>

          <p className="home-hero__address text-xs text-ink-muted dark:text-stone-300">
            Area Fakultas Teknik (FT) UNY, Karangmalang, Yogyakarta
          </p>
          <p className="home-hero__availability border-t border-stone-200 pt-2 text-xs text-ink-muted dark:border-stone-700 dark:text-stone-300">
            <RiArmchairLine className="inline-block" /> Kursi tersedia: Indoor ({seatSummary.indoor.available}) · Semi-Outdoor ({seatSummary.semiOutdoor.available})
          </p>
        </Link>

        <Link
          to="/products"
          className="home-hero__menu group inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-primary shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-amber-100 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white dark:bg-brand-primary dark:text-white dark:hover:bg-brand-secondary dark:hover:text-surface-dark"
        >
          <span>Lihat Menu</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover:translate-x-1"
          >
            <RiArrowRightLine />
          </span>
        </Link>

        <article className="home-hero__mood group rounded-3xl border border-white/80 bg-white p-5 text-ink-primary shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30 sm:p-6 dark:border-stone-700 dark:bg-surface-dark-card dark:text-stone-100">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="home-hero__mood-label text-[11px] font-bold tracking-wider text-brand-secondary uppercase dark:text-amber-300">
                Mood Brew
              </span>
              <h2 className="mt-1 text-lg font-bold leading-tight">
                Lagi ngerasa gimana hari ini?
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="home-hero__mood-icon inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 dark:bg-brand-secondary/20"
            >
              <RiCupFill className="text-brand-primary dark:text-brand-secondary" />
            </span>
          </div>

          <form onSubmit={handleMoodSubmit} className="mt-4">
            <label htmlFor="home-mood-input" className="sr-only">
              Ceritakan suasana hatimu
            </label>
            <div className="home-hero__mood-field flex items-center rounded-full border border-stone-200 bg-stone-50 p-1 transition-colors focus-within:border-brand-secondary dark:border-stone-700 dark:bg-surface-dark">
              <input
                id="home-mood-input"
                type="text"
                maxLength={500}
                value={moodInput}
                onChange={(event) => setMoodInput(event.target.value)}
                placeholder="Ceritain mood kamu, kami pilihkan kopinya"
                className="home-hero__mood-input h-10 min-w-0 flex-1 bg-transparent px-3 text-xs text-ink-primary placeholder:text-ink-muted focus:outline-none dark:text-stone-100 dark:placeholder:text-stone-400"
              />
              <button
                type="submit"
                aria-label="Cari rekomendasi menu"
                className="home-hero__mood-submit inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-lg text-white transition-all duration-300 hover:scale-105 hover:bg-brand-primary/85 active:scale-95 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-amber-400"
              >
                <RiArrowRightLine />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {QUICK_MOODS.map((mood) => (
                <button
                  key={mood.label}
                  type="button"
                  aria-pressed={moodInput === mood.text}
                  onClick={() => setMoodInput(mood.text)}
                  className="home-hero__mood-quick rounded-full border border-stone-200 px-2.5 py-1 text-[11px] font-medium text-ink-muted transition-colors hover:border-brand-secondary hover:bg-brand-secondary/10 hover:text-brand-primary aria-pressed:border-brand-secondary aria-pressed:bg-brand-secondary/10 aria-pressed:text-brand-primary dark:border-stone-700 dark:text-stone-300 dark:hover:bg-brand-secondary/20 dark:hover:text-amber-200 dark:aria-pressed:bg-brand-secondary/20 dark:aria-pressed:text-amber-200"
                >
                  {mood.label}
                </button>
              ))}
            </div>
          </form>
        </article>
      </div>
      <div className="home-hero__footer">
        <Footer />
      </div>
    </section>
  )
}
