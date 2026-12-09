import { Link } from 'react-router-dom'
import { useOperationalStatus } from '../hooks/useOperationalStatus.js'
import { resolveAssetUrl } from '../utils/menu.js'
import { RiMacbookLine, RiLeafFill , RiGraduationCapFill, RiArrowRightLine  } from 'react-icons/ri'


const HIGHLIGHTS = [
  { value: 'Area Sejuk FT UNY', label: 'Indoor & Semi-Outdoor' },
  { value: 'Mulai Rp 5.000', label: 'Ramah kantong kuliah' },
  { value: 'Wi-Fi & Stopkontak', label: 'Nyaman buat nugas' },
]

const FACILITIES = [
  {
    id: 'indoor',
    icon: <RiMacbookLine className="text-brand-primary dark:text-brand-secondary"/>,
    badge: 'Fokus & Nugas',
    title: 'Ruang Indoor Sejuk',
    description:
      'Suasana tenang, bersih, dan sejuk yang dirancang nyaman untuk mengerjakan tugas kuliah, menyusun laporan, maupun kerja kelompok dadakan.',
  },
  {
    id: 'semi-outdoor',
    icon: <RiLeafFill className="text-brand-primary dark:text-brand-secondary"/>,
    badge: 'Santai & Diskusi',
    title: 'Area Semi-Outdoor Nyaman',
    description:
      'Ruang terbuka yang teduh untuk melepas penat di sela jadwal kuliah, bersenda gurau bersama teman, atau sekadar menikmati segelas kopi sore.',
  },
  {
    id: 'campus-spot',
    icon: <RiGraduationCapFill className="text-brand-primary dark:text-brand-secondary"/>,
    badge: 'Dalam Kampus',
    title: 'Strategis & Ramah Kantong',
    description:
      'Berlokasi tepat di lingkungan Fakultas Teknik UNY sehingga mudah dijangkau jalan kaki, dengan pilihan menu lengkap mulai dari Rp5.000.',
  },
]

export default function About() {
  const { isOpen, statusLabel, hoursLabel } = useOperationalStatus()
  const aboutImageUrl = resolveAssetUrl('images/about-jawara.webp')

  return (
    <div className="space-y-14 pb-6">
      {/* 1. HEADER & PROFIL SPLIT SECTION */}
      <section
        aria-labelledby="about-heading"
        className="grid items-center gap-8 rounded-3xl border border-stone-200/80 bg-surface-card p-6 shadow-xs sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10 dark:border-stone-800 dark:bg-surface-dark-card"
      >
        {/* Foto Cafe Jawara */}
        <div className="lg:col-span-5">
          <div className="group relative overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-100 shadow-md dark:border-stone-700 dark:bg-stone-800">
            <img
              src={aboutImageUrl}
              alt="Suasana ruang dan area duduk Cafe Jawara di Fakultas Teknik UNY"
              className="aspect-[1/1] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
            />

            <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
              
            </div>
          </div>
        </div>

        {/* Narasi Profil */}
        <div className="space-y-5 lg:col-span-7">
          <div className="space-y-2.5">
            <p className="inline-block rounded-full bg-brand-secondary/15 px-3 py-1 text-xs font-bold tracking-wider text-brand-secondary uppercase dark:bg-brand-secondary/20 dark:text-amber-300">
              Cerita Kami
            </p>
            <h1
              id="about-heading"
              className="text-3xl leading-tight font-extrabold tracking-tight text-brand-primary sm:text-4xl dark:text-amber-200"
            >
              Tentang Cafe Jawara 
            </h1>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base dark:text-stone-300">
            <p>
              Berlokasi strategis di dalam Area Fakultas Teknik (FT) Universitas Negeri Yogyakarta (UNY), kami hadir menemani ritme kuliah, diskusi kelompok, dan pengerjaan tugas akhir mahasiswa dengan sajian kopi, minuman segar, serta makanan berat ramah kantong.
            </p>
            <p>
              Nikmati area Indoor dan Semi-Outdoor yang sejuk dengan pencahayaan alami, dilengkapi Wi-Fi cepat dan stopkontak di setiap meja agar fokus nugas tetap terjaga.
            </p>
          </div>

          {/* Ringkasan Highlight */}
          <dl className="grid grid-cols-3 gap-3 border-t border-stone-200/80 pt-5 dark:border-stone-800">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-surface-light px-3 py-2.5 dark:bg-surface-dark"
              >
                <dd className="mt-0.5 text-sm font-extrabold text-brand-primary sm:text-base dark:text-amber-300">
                  {item.value}
                </dd>
                <dt className="text-[11px] font-medium text-ink-muted dark:text-stone-400">
                  {item.label}
                </dt>
                
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. TIGA KARTU FASILITAS */}
      <section aria-labelledby="facilities-heading" className="space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-bold tracking-wider text-brand-secondary uppercase dark:text-amber-300">
            Fasilitas &amp; Suasana
          </p>
          <h2
            id="facilities-heading"
            className="text-2xl font-bold tracking-tight text-brand-primary dark:text-amber-200"
          >
            Kenapa Nyaman Berlama-lama di Cafe Jawara?
          </h2>
          <p className="text-sm text-ink-muted dark:text-stone-400">
            Tiga hal utama yang paling disukai pengunjung saat datang untuk belajar maupun berkumpul.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {FACILITIES.map((facility) => (
            <article
              key={facility.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-surface-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-secondary/60 hover:shadow-lg dark:border-stone-800 dark:bg-surface-dark-card"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-secondary/15 text-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-brand-secondary/20"
                  >
                    {facility.icon}
                  </span>
                  <span className="rounded-full border border-stone-200 bg-surface-light px-2.5 py-1 text-[11px] font-semibold text-ink-muted dark:border-stone-700 dark:bg-surface-dark dark:text-stone-300">
                    {facility.badge}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-ink-primary transition-colors group-hover:text-brand-secondary dark:text-white dark:group-hover:text-amber-300">
                    {facility.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted dark:text-stone-300">
                    {facility.description}
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-secondary transition-transform duration-300 group-hover:scale-x-100"
              />
            </article>
          ))}
        </div>
      </section>

      {/* 3. BANNER AJAKAN KUNJUNGAN */}
      <section
        aria-labelledby="about-cta-heading"
        className="relative overflow-hidden rounded-3xl bg-brand-primary px-6 py-8 text-white shadow-md sm:px-10 sm:py-10 dark:border dark:border-stone-800 dark:bg-surface-dark-card"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand-secondary/25 blur-2xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <h2 id="about-cta-heading" className="text-xl font-bold sm:text-2xl">
              Siap mampir setelah kelas selesai?
            </h2>
            <p className="text-sm leading-relaxed text-amber-100/90 dark:text-stone-300">
              Cek daftar menu dan harga terlebih dahulu agar tinggal pesan saat sampai di lokasi. {hoursLabel}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-secondary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-600"
            >
              <span>Jelajahi Menu</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <RiArrowRightLine />
              </span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-300/60 hover:bg-white/20"
            >
              <span>Lihat Lokasi</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
