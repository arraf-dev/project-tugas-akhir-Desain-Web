import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-lg rounded-xl border border-neutral-200 p-8 text-center dark:border-neutral-800">
      <p className="text-xs font-semibold text-neutral-500 uppercase">404</p>
      <h1 className="mt-2 text-2xl font-bold">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        Tautan yang Anda buka tidak tersedia di website Cafe Jawara FT UNY.
      </p>
      <Link
        to="/"
        className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-neutral-900 px-5 text-sm font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900"
      >
        Kembali ke Beranda
      </Link>
    </section>
  )
}
