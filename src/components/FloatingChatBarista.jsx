import { CAFE_CHANNELS, CAFE_INFO } from '../utils/cafeInfo.js'
import { useTheme } from '../hooks/useTheme.js'

export default function FloatingChatBarista() {
  const { isChatOpen, toggleChat, closeChat } = useTheme()

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 print:hidden">
      {isChatOpen && (
        <section
          aria-label="Panel Bantuan Chat Barista"
          className="w-72 rounded-xl border border-neutral-200 bg-white p-4 shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold">Butuh Bantuan Barista?</h2>
              <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                Hubungi tim {CAFE_INFO.name} untuk pertanyaan menu, alergen, atau ketersediaan meja.
              </p>
            </div>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Tutup panel bantuan"
              className="rounded px-2 py-1 text-xs hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              ✕
            </button>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href={CAFE_CHANNELS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              Chat via WhatsApp Resmi
            </a>
            <a
              href={CAFE_CHANNELS.gofood}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-neutral-300 px-3 text-xs font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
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
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-neutral-900 px-4 text-sm font-medium text-white shadow-md hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900"
      >
        <span>Chat Barista</span>
      </button>
    </div>
  )
}
