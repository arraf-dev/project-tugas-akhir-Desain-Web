export const preferences = ['Segar', 'Manis', 'Creamy', 'Hangat', 'Ringan', 'Non-kopi']

const suggestions = new Map([
  ['Happy', 'Segar'],
  ['Sadness', 'Creamy'],
  ['Anger', 'Ringan'],
  ['Fear', 'Hangat'],
  ['Love', 'Manis'],
])

export function confidenceThreshold(value) {
  const parsed = Number(value)
  return String(value ?? '').trim() && Number.isFinite(parsed) && parsed >= 0 && parsed <= 1
    ? parsed
    : 0.60
}

export function suggestedPreference({ label, score }, threshold) {
  return score >= threshold ? suggestions.get(label) ?? '' : ''
}
