import { motion } from 'motion/react'
import { RiArrowLeftSLine, RiArrowRightSLine } from 'react-icons/ri'

export default function FloatingPillPagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  const safePage = Math.min(Math.max(1, currentPage), totalPages)

  return (
    <nav role="navigation" aria-label="Navigasi halaman menu" className="mx-auto flex w-full justify-center">
      <ul className="flex flex-row items-center gap-1 rounded-full border border-ink-muted/20 bg-surface-card/90 p-1 shadow-sm transition-all dark:border-white/10 dark:bg-surface-dark-card/90">
        <li>
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => onPageChange(Math.max(1, safePage - 1))}
            aria-label="Halaman sebelumnya"
            className="inline-flex h-9 items-center gap-1 rounded-full px-3 text-xs font-medium text-ink-primary transition-colors hover:bg-brand-secondary/10 disabled:pointer-events-none disabled:opacity-40 dark:text-[#FBF9F6] dark:hover:bg-white/10"
          >
            <RiArrowLeftSLine aria-hidden="true" className="size-4" />
            <span className="hidden sm:inline">Sebelumnya</span>
          </button>
        </li>

        <li className="mx-1 flex items-center">
          <div className="relative flex items-center">
            {Array.from({ length: totalPages }).map((_, index) => {
              const page = index + 1
              const isActive = safePage === page

              return (
                <div key={page} className="relative">
                  <button
                    type="button"
                    aria-label={`Halaman ${page}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => onPageChange(page)}
                    className={`relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold tracking-tighter transition-colors ${
                      isActive
                        ? 'text-white dark:text-surface-dark'
                        : 'text-ink-muted hover:bg-brand-secondary/10 hover:text-ink-primary dark:text-[#b5a8a0] dark:hover:bg-white/10 dark:hover:text-[#FBF9F6]'
                    }`}
                  >
                    {page}
                  </button>
                  {isActive && (
                    <motion.div
                      layoutId="menu-pagination-pill"
                      className="absolute inset-0 rounded-full bg-brand-primary shadow-md dark:bg-brand-secondary"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </li>

        <li>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
            aria-label="Halaman berikutnya"
            className="inline-flex h-9 items-center gap-1 rounded-full px-3 text-xs font-medium text-ink-primary transition-all hover:bg-brand-secondary/10 active:scale-95 disabled:pointer-events-none disabled:opacity-40 dark:text-[#FBF9F6] dark:hover:bg-white/10"
          >
            <span className="hidden sm:inline">Berikutnya</span>
            <RiArrowRightSLine aria-hidden="true" className="size-4" />
          </button>
        </li>
      </ul>
    </nav>
  )
}
