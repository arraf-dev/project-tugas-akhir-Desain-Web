import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { confidenceThreshold, preferences, suggestedPreference } from '../src/features/mood-brew/recommendations.js'
import { matchingProducts } from '../src/utils/menu.js'

test('menu demo memberi kecocokan yang berbeda untuk keenam preferensi', () => {
  const menu = JSON.parse(readFileSync(new URL('../public/data/menu.json', import.meta.url), 'utf8'))
  assert.deepEqual(matchingProducts(menu), menu)
  for (const item of menu) {
    assert.equal(item.isSample, true)
    assert.ok(Number.isInteger(item.price) && item.price > 0)
    assert.ok(item.preferences.length && item.preferences.every(tag => preferences.includes(tag)))
  }
  for (const preference of preferences) {
    const matches = matchingProducts(menu, preference)
    assert.ok(matches.length > 0 && matches.length < menu.length, preference)
  }
})

test('ambang dapat diatur dan nilai tidak valid memakai 0,60', () => {
  for (const value of [undefined, '', ' ', 'abc', -1, 1.5]) assert.equal(confidenceThreshold(value), 0.60)
  for (const value of [0, 0.25, 1]) assert.equal(confidenceThreshold(String(value)), value)
})

test('pemetaan label, ambang inklusif, netral, dan label asing', () => {
  for (const [label, expected] of Object.entries({
    Happy: 'Segar', Sadness: 'Creamy', Anger: 'Ringan', Fear: 'Hangat', Love: 'Manis', Neutral: '', Unknown: '',
  })) {
    assert.equal(suggestedPreference({ label, score: 0.60 }, 0.60), expected)
    assert.equal(suggestedPreference({ label, score: 0.59 }, 0.60), '')
  }
})

test('pencocokan hanya dari atribut eksplisit dalam katalog', () => {
  const tagged = { id: 'a', name: 'Fixture A', preferences: [' Segar ', 'NON-KOPI'] }
  const untagged = { id: 'b', name: 'Segar' }
  const menu = [tagged, untagged]
  assert.deepEqual(matchingProducts(menu, 'Non-kopi'), [tagged])
  assert.deepEqual(matchingProducts(menu, 'Segar'), [tagged])
  assert.deepEqual(matchingProducts(menu, 'Hangat'), [])
  assert.deepEqual(matchingProducts([], 'Segar'), [])
})

test('bentuk katalog dan jenis atribut diperiksa', () => {
  const invalidMenus = [
    {}, null, [null], [{ name: 'A' }], [{ id: ' ', name: 'A' }],
    [{ id: 3, name: 'A', preferences: 'segar' }], [{ id: 1, name: 'A' }, { id: '1', name: 'B' }],
  ]
  for (const invalid of invalidMenus) {
    assert.throws(() => matchingProducts(invalid, 'Segar'))
  }
})
