import { useEffect, useRef, useState } from 'react'
import coffee from '../assets/mood-brew-coffee.webp'
import { analysisConfigured, classifyMood } from '../features/mood-brew/api.js'
import MenuResults from '../features/mood-brew/MenuResults.jsx'
import { confidenceThreshold, preferences, suggestedPreference } from '../features/mood-brew/recommendations.js'
import '../features/mood-brew/mood-brew.css'

const threshold = confidenceThreshold(import.meta.env.VITE_MOOD_CONFIDENCE_THRESHOLD)
const emotionNames = new Map(Object.entries({
  Happy: 'Senang', Sadness: 'Sedih', Anger: 'Marah', Fear: 'Takut', Love: 'Kasih sayang', Neutral: 'Netral',
}))

export default function MoodBrew() {
  const [text, setText] = useState('')
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')
  const [prediction, setPrediction] = useState(null)
  const [preference, setPreference] = useState('')
  const [confirmed, setConfirmed] = useState('')
  const request = useRef(null)
  const input = useRef(null)
  const firstChoice = useRef(null)
  const length = Array.from(text).length

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Mood Brew | Katalog Coffee Shop'
    return () => {
      document.title = previousTitle
      request.current?.abort()
    }
  }, [])

  function cancelAnalysis() {
    request.current?.abort()
    setPending(false)
  }

  function startOver() {
    cancelAnalysis()
    setText('')
    setPrediction(null)
    setMessage('')
    setPreference('')
    setConfirmed('')
    const focusTarget = analysisConfigured ? input : firstChoice
    focusTarget.current.focus()
  }

  async function analyze(event) {
    event.preventDefault()
    cancelAnalysis()
    setPrediction(null)
    setMessage('')
    setConfirmed('')
    setPreference('')
    if (!text.trim() || length > 500) {
      setMessage(length > 500 ? 'Gunakan maksimal 500 karakter.' : 'Tulis suasana hatimu terlebih dahulu.')
      input.current.focus()
      return
    }
    const controller = new AbortController()
    request.current = controller
    setPending(true)
    try {
      const result = await classifyMood(text.trim(), controller.signal)
      if (controller.signal.aborted) return
      setPrediction(result)
      setPreference(suggestedPreference(result, threshold))
    } catch (error) {
      if (!controller.signal.aborted) setMessage(error.name === 'TimeoutError'
        ? 'Analisis kehabisan waktu. Coba lagi atau pilih preferensi sendiri.'
        : 'Analisis belum tersedia. Coba lagi atau pilih preferensi sendiri.')
    } finally {
      if (!controller.signal.aborted) setPending(false)
    }
  }

  return (
    <article className="mood-brew">
      <header className="brew-hero">
        <div>
          <h1>Mood <em>Brew</em></h1>
          <p>Ceritakan suasana hatimu untuk menemukan pilihan minuman, atau <a href="#brew-preference">langsung pilih rasa</a> yang kamu inginkan.</p>
        </div>
        <img src={coffee} width="1100" height="733" alt="" />
      </header>
      <div className="brew-panels">
        <form className="brew-panel" onSubmit={analyze}>
          <h2><label htmlFor="brew-story">Bagaimana harimu?</label></h2>
          <p id="brew-privacy">{analysisConfigured
            ? 'Tulis dalam bahasa Indonesia. Ceritamu hanya dipakai saat analisis.'
            : 'Analisis otomatis belum diaktifkan. Kamu tetap bisa memilih rasa.'}</p>
          <textarea id="brew-story" ref={input} rows={3} value={text} disabled={!analysisConfigured}
            aria-describedby="brew-privacy brew-count" aria-invalid={length > 500}
            placeholder="Hari ini aku merasa…"
            onChange={event => {
              cancelAnalysis()
              setText(event.target.value)
              setMessage('')
              if (prediction) {
                setPreference('')
                setConfirmed('')
              }
              setPrediction(null)
            }} />
          <small id="brew-count">{length} / 500 karakter</small>
          <button className="brew-button" disabled={pending || !analysisConfigured}>{pending ? 'Menganalisis…' : 'Analisis suasana hati'}</button>
          <div role="status" className="brew-feedback">
            {pending && 'Sedang membaca ceritamu…'}
            {message}
            {prediction && <>
              <strong>Perkiraan emosi: {emotionNames.get(prediction.label) ?? prediction.label}</strong>
              <p>Skor model {Math.round(prediction.score * 100)}%. {suggestedPreference(prediction, threshold)
                ? 'Kamu bisa mengubah usulan rasa sebelum melihat menu.'
                : 'Silakan pilih sendiri rasa yang kamu inginkan.'}</p>
            </>}
          </div>
        </form>
        <div className="brew-panel brew-tastes">
          <fieldset id="brew-preference" tabIndex={-1}>
            <legend>Pilih preferensimu</legend>
            <p>Kamu bisa langsung memilih tanpa menceritakan suasana hati.</p>
            <div className="brew-options">
              {preferences.map(option => <label key={option}>
                <input type="radio" name="brew-preference" checked={preference === option}
                  ref={option === preferences[0] ? firstChoice : undefined}
                  value={option} onChange={() => {
                    cancelAnalysis()
                    setPreference(option)
                    setConfirmed('')
                  }} />
                {option}
              </label>)}
            </div>
          </fieldset>
          <button className="brew-button brew-secondary" disabled={!preference} onClick={() => setConfirmed(preference)}>
            Lihat rekomendasi <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      {confirmed && <MenuResults key={confirmed} preference={confirmed} />}
      {(text || preference || message) && <button type="button" className="brew-link brew-reset" onClick={startOver}>Coba lagi dari awal</button>}
    </article>
  )
}
