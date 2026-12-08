import { CAFE_CHANNELS, CAFE_INFO } from '../utils/cafeInfo.js'
import { useTheme } from '../hooks/useTheme.js'
import { RiDiscussFill  } from 'react-icons/ri'

export default function FloatingChatBarista() {
  const { isChatOpen, toggleChat, closeChat } = useTheme()

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 print:hidden">
      {isChatOpen && (
        <section
          aria-label="Panel Bantuan Chat Barista"
          className="w-72 rounded-xl border border-ink-muted/20 bg-surface-card p-4 shadow-lg dark:border-white/15 dark:bg-surface-dark-card"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold">Butuh Bantuan Barista?</h2>
              <p className="mt-1 text-xs text-ink-muted dark:text-[#b5a8a0]">
                Hubungi tim {CAFE_INFO.name} untuk pertanyaan menu, alergen, atau ketersediaan meja.
              </p>
            </div>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Tutup panel bantuan"
              className="rounded px-2 py-1 text-xs hover:bg-brand-secondary/10 dark:hover:bg-white/10"
            >
              ✕
            </button>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href={CAFE_CHANNELS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-brand-accent px-3 text-xs font-semibold text-white hover:bg-brand-accent/90"
            >
              Chat via WhatsApp Resmi
            </a>
            <a
              href={CAFE_CHANNELS.gofood}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-ink-muted/30 px-3 text-xs font-medium hover:bg-brand-secondary/10 dark:border-white/15 dark:hover:bg-white/10"
            >
              Pesan Antar via GoFood
            </a>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={toggleChat}
        aria-expanded={isChatOpen}
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-primary px-4 text-sm font-medium text-white shadow-md hover:bg-brand-primary/90 dark:bg-brand-secondary dark:text-surface-dark dark:hover:bg-brand-secondary/90"
      >
        <RiDiscussFill />
        <span>Chat Barista</span>
      </button>
    </div>
  )
}
