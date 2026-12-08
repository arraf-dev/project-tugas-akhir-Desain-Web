export const MOOD_PREFERENCES = [
  { key: 'segar', label: 'Segar' },
  { key: 'creamy', label: 'Creamy' },
  { key: 'hangat', label: 'Hangat' },
  { key: 'ringan', label: 'Ringan' },
  { key: 'manis', label: 'Manis' },
  { key: 'non-kopi', label: 'Non-Kopi' },
  { key: 'dingin', label: 'Dingin' },
  { key: 'tidak-manis', label: 'Tidak Manis' },
]

export const EMOTION_TO_PREF = {
  Happy: 'segar',
  Sadness: 'creamy',
  Anger: 'ringan',
  Fear: 'hangat',
  Love: 'manis',
  Neutral: null,
}

export const MOOD_TRANSPARENCY_NOTE =
  'Rekomendasi Mood Brew memetakan kata kunci suasana hati ke karakteristik rasa menu. Anda bebas mengganti preferensi rasa kapan saja.'

const EMOTION_KEYWORDS = {
  Happy: ['senang', 'bahagia', 'semangat', 'ceria', 'asik', 'asyik', 'seru', 'gembira', 'mantap', 'hepi', 'happy', 'segar', 'panas', 'gerah', 'cerah', 'lulus', 'berhasil'],
  Sadness: ['sedih', 'galau', 'capek', 'lelah', 'lesu', 'down', 'patah', 'murung', 'hujan', 'kangen', 'sendiri', 'badmood', 'bad mood', 'stress', 'stres', 'pusing', 'nugas'],
  Anger: ['kesal', 'kesel', 'marah', 'bete', 'bt', 'emosi', 'jengkel', 'sebel', 'sebal', 'dongkol', 'macet', 'revisi', 'deadline'],
  Fear: ['takut', 'cemas', 'deg-degan', 'degdegan', 'grogi', 'khawatir', 'gugup', 'panik', 'dingin', 'ujian', 'presentasi', 'sidang', 'tegang'],
  Love: ['sayang', 'cinta', 'romantis', 'manis', 'nyaman', 'baper', 'rindu', 'suka', 'jatuh cinta', 'hangat', 'tenang'],
}

const DIRECT_PREF_KEYWORDS = {
  'non-kopi': ['non-kopi', 'non kopi', 'tanpa kopi', 'bukan kopi', 'teh', 'coklat', 'cokelat', 'matcha', 'susu'],
  'tidak-manis': ['tidak manis', 'gak manis', 'ga manis', 'less sugar', 'pahit', 'tanpa gula'],
  dingin: ['dingin', 'es', 'ice', 'adem'],
  hangat: ['hangat', 'panas', 'hot', 'anget'],
  segar: ['segar', 'seger', 'fresh'],
  creamy: ['creamy', 'lembut', 'susu'],
  ringan: ['ringan', 'santai', 'enteng'],
  manis: ['manis', 'sweet'],
}

export function detectEmotionFromText(inputText = '') {
  const normalized = inputText.trim().toLowerCase()
  if (!normalized) {
    return { detectedEmotion: 'Neutral', suggestedPref: null }
  }

  for (const [prefKey, keywords] of Object.entries(DIRECT_PREF_KEYWORDS)) {
    if (keywords.some(keyword => normalized.includes(keyword))) {
      return {
        detectedEmotion: 'Neutral',
        suggestedPref: prefKey,
      }
    }
  }

  let bestEmotion = 'Neutral'
  let bestScore = 0

  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS)) {
    const score = keywords.reduce((acc, keyword) => (normalized.includes(keyword) ? acc + 1 : acc), 0)
    if (score > bestScore) {
      bestScore = score
      bestEmotion = emotion
    }
  }

  return {
    detectedEmotion: bestEmotion,
    suggestedPref: EMOTION_TO_PREF[bestEmotion] ?? null,
  }
}

export function getRecommendedMenuIds(menu, preferenceKey, limit = 6) {
  if (!preferenceKey || !Array.isArray(menu)) return []
  const target = preferenceKey.trim().toLowerCase()
  return menu
    .filter(item => Array.isArray(item.tags) && item.tags.some(tag => tag.toLowerCase() === target))
    .slice(0, limit)
    .map(item => item.id)
}

export function analyzeMood({ inputText = '', preference = null, menu = [] }) {
  const trimmedText = inputText.trim()
  if (!trimmedText && !preference) return null

  const detection = trimmedText
    ? detectEmotionFromText(trimmedText)
    : { detectedEmotion: 'Neutral', suggestedPref: preference }

  const activePref = preference || detection.suggestedPref
  const recommendedIds = getRecommendedMenuIds(menu, activePref)

  return {
    inputText: trimmedText,
    detectedEmotion: detection.detectedEmotion,
    suggestedPref: activePref,
    recommendedIds,
  }
}
