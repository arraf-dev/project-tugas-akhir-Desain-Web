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
  'Mood Brew memetakan kata kunci suasana hati ke karakteristik rasa menu. Anda bebas mengganti preferensi rasa kapan saja.'

const EMOTION_KEYWORDS = {
  Happy: [
    'senang', 'bahagia', 'semangat', 'ceria', 'asik', 'asyik', 'seru', 'gembira',
    'mantap', 'hepi', 'happy', 'girang', 'lega', 'bersyukur', 'syukur', 'puas',
    'bangga', 'sukses', 'lulus', 'kelar', 'selesai', 'beres', 'produktif', 'fokus',
    'santai', 'rileks', 'chill', 'nongkrong', 'ngumpul', 'hangout', 'cerah', 'panas',
    'gerah', 'terik', 'liburan', 'libur', 'weekend', 'gajian', 'menang', 'berhasil',
    'mood bagus', 'good mood', 'keren', 'jos', 'optimis',
    'alhamdulillah', 'yeay', 'hore', 'akhirnya', 'lancar',
  ],
  Sadness: [
    'sedih', 'galau', 'capek', 'cape', 'lelah', 'letih', 'lesu', 'lemas', 'lemes',
    'down', 'patah hati', 'patah', 'putus', 'murung', 'suram', 'hampa', 'sepi',
    'kesepian', 'sendiri', 'kangen', 'hujan', 'mendung', 'badmood', 'bad mood',
    'stres', 'stress', 'pusing', 'mumet', 'penat', 'burnout', 'jenuh', 'bosan',
    'bosen', 'ngantuk', 'mengantuk', 'kurang tidur', 'begadang', 'nugas', 'tugas',
    'gagal', 'kecewa', 'nyesek', 'nangis', 'menangis', 'pilu', 'sendu', 'melow',
    'mellow', 'suntuk', 'loyo', 'drop', 'ga semangat', 'gak semangat', 'tidak semangat',
    'males', 'malas', 'kurang fit', 'butuh hiburan', 'butuh pelukan',
  ],
  Anger: [
    'kesal', 'kesel', 'marah', 'emosi', 'bete', 'bt', 'jengkel', 'sebel', 'sebal',
    'dongkol', 'gondok', 'muak', 'geram', 'naik darah', 'macet', 'revisi', 'revisian',
    'deadline', 'mepet', 'ribet', 'ruwet', 'nyebelin', 'menyebalkan', 'bad day',
    'jengah', 'frustasi', 'frustrasi', 'kacau', 'berantakan', 'ga jelas', 'gak jelas',
    'susah banget', 'ngamuk', 'mengganggu', 'ganggu', 'zonk', 'parah banget',
    'bikin emosi', 'bete banget', 'kesel banget', 'emosian', 'gerah hati', 'sumpek',
  ],
  Fear: [
    'takut', 'cemas', 'deg-degan', 'degdegan', 'deg degan', 'grogi', 'khawatir',
    'kuatir', 'gugup', 'panik', 'was-was', 'waswas', 'gelisah', 'ragu', 'bimbang',
    'tegang', 'merinding', 'kedinginan', 'masuk angin', 'ujian', 'uts',
    'uas', 'kuis', 'quiz', 'presentasi', 'sidang', 'skripsi', 'wawancara', 'interview',
    'tes', 'test', 'nervous', 'overthinking', 'kepikiran', 'bingung', 'belum siap',
    'ngeblank', 'gemeter', 'gemetar', 'khawatir banget', 'takut gagal', 'serem',
    'horor', 'meriang', 'menggigil',
  ],
  Love: [
    'sayang', 'cinta', 'romantis', 'nyaman', 'baper', 'jatuh cinta',
    'kasmaran', 'naksir', 'gebetan', 'pacar', 'pasangan', 'kencan', 'nge-date',
    'ngedate', 'date', 'mesra', 'tenang', 'damai', 'tentram', 'rindu',
    'suka banget', 'terharu', 'tersentuh', 'berbunga', 'penuh cinta', 'lovely',
    'crush', 'bucin', 'cozy', 'adem ayem', 'suka', 'cintaku', 'sayangku',
    'harmonis', 'spesial', 'istimewa',
  ],
}

const DIRECT_PREF_KEYWORDS = {
  'non-kopi': ['non-kopi', 'non kopi', 'tanpa kopi', 'bukan kopi', 'teh', 'coklat', 'cokelat', 'matcha', 'susu'],
  'tidak-manis': ['tidak manis', 'gak manis', 'ga manis', 'less sugar', 'pahit', 'tanpa gula'],
  dingin: ['dingin', 'es', 'ice', 'adem'],
  hangat: ['hangat', 'panas', 'hot', 'anget'],
  segar: ['segar', 'seger', 'fresh'],
  creamy: ['creamy', 'lembut'],
  ringan: ['ringan', 'enteng'],
  manis: ['manis', 'sweet'],
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function matchesKeyword(normalizedText, keyword) {
  const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegex(keyword)}($|[^a-z0-9])`, 'i')
  return pattern.test(normalizedText)
}

export function detectEmotionFromText(inputText = '') {
  const normalized = inputText.trim().toLowerCase()
  if (!normalized) {
    return { detectedEmotion: 'Neutral', suggestedPref: null }
  }

  let bestEmotion = 'Neutral'
  let bestScore = 0

  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS)) {
    const score = keywords.reduce((acc, keyword) => (matchesKeyword(normalized, keyword) ? acc + 1 : acc), 0)
    if (score > bestScore) {
      bestScore = score
      bestEmotion = emotion
    }
  }

  let directPref = null
  for (const [prefKey, keywords] of Object.entries(DIRECT_PREF_KEYWORDS)) {
    if (keywords.some(keyword => matchesKeyword(normalized, keyword))) {
      directPref = prefKey
      break
    }
  }

  return {
    detectedEmotion: bestEmotion,
    suggestedPref: directPref ?? EMOTION_TO_PREF[bestEmotion] ?? null,
  }
}

const CATEGORY_PRIORITY = {
  Kopi: 3,
  'Non-Kopi': 3,
  Camilan: 2,
  'Makanan Berat': 1,
}

export function getRecommendedMenuIds(menu, preferenceKey, limit = Infinity) {
  if (!preferenceKey || !Array.isArray(menu)) return []
  const target = preferenceKey.trim().toLowerCase()

  return menu
    .map((item, index) => {
      const normalizedTags = Array.isArray(item.tags)
        ? item.tags.map(tag => String(tag).trim().toLowerCase())
        : []
      const tagIndex = normalizedTags.indexOf(target)
      if (tagIndex === -1) return null

      const categoryScore = (CATEGORY_PRIORITY[item.category] ?? 0) * 100
      const primaryTagScore = Math.max(0, 20 - tagIndex * 4)
      const featuredScore = item.isFeatured ? 15 : 0

      return {
        id: item.id,
        score: categoryScore + primaryTagScore + featuredScore,
        index,
      }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map(entry => entry.id)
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
