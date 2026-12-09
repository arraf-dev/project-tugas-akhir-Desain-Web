import { Link } from 'react-router-dom'
import PlugSocket from '../components/ui/plug-socket'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-lg rounded-xl border border-ink-muted/20 bg-surface-card p-8 text-center dark:border-white/10 dark:bg-surface-dark-card">
      <p className="text-xs font-semibold tracking-wider text-brand-secondary uppercase">404</p>
      <h1 className="mt-2 text-2xl font-bold">Halaman Tidak Ditemukan</h1>
      <div className="mt-5 flex justify-center">
        <PlugSocket
          style={{ width: 280, maxWidth: '100%' }}
          aria-label="Stopkontak dan steker yang terlepas"
        />
      </div>
      <p className="mt-2 text-sm text-ink-muted dark:text-[#b5a8a0]">
        Tautan yang Anda buka tidak tersedia di website Cafe Jawara FT UNY.
      </p>
      <Link
        to="/"
        className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-semibold text-white hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
      >
        Kembali ke Beranda
      </Link>
    </section>
  )
}
