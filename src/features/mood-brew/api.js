const apiBase = (import.meta.env.VITE_MOOD_API_URL ??
  (import.meta.env.DEV ? 'http://127.0.0.1:8000' : '')).replace(/\/+$/, '')
export const analysisConfigured = Boolean(apiBase)

export async function classifyMood(text, signal) {
  if (!apiBase) throw new Error('Analisis otomatis belum diaktifkan.')
  const response = await fetch(`${apiBase}/api/mood/classify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
    signal: AbortSignal.any([signal, AbortSignal.timeout(15000)]),
    cache: 'no-store',
    credentials: 'omit',
  })
  if (!response.ok) throw new Error('Layanan analisis belum tersedia.')
  const data = await response.json()
  if (typeof data?.label !== 'string' || !data.label.trim() ||
    !Number.isFinite(data.score) || data.score < 0 || data.score > 1 ||
    !Number.isFinite(data.inferenceTimeMs) || data.inferenceTimeMs < 0) {
    throw new Error('Hasil analisis belum dapat dibaca.')
  }
  return data
}
