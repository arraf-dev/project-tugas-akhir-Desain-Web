async page => {
  const root = new URL(page.url()).origin
  const brew = root + '/mood-brew'
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const check = (passed, message) => { if (!passed) throw new Error(message) }
  const heading = name => page.getByRole('heading', { name, exact: true })
  const button = name => page.getByRole('button', { name })
  const radio = name => page.getByRole('radio', { name, exact: true })
  const story = page.getByRole('textbox', { name: 'Bagaimana harimu?' })
  const analyze = button('Analisis suasana hati')
  const show = button('Lihat rekomendasi')
  const api = '**/api/mood/classify'
  const catalog = '**/data/menu.json'
  const routes = [['/', 'Beranda'], ['/products', 'Produk'], ['/about', 'Tentang'], ['/contact', 'Kontak'], ['/mood-brew', 'Mood Brew']]
  const source = await page.request.get(root + '/data/menu.json')
  check(source.ok(), 'JSON katalog tidak dapat dimuat')
  const products = await source.json()
  const sampleNotice = 'Menu dan harga berikut adalah contoh untuk pengujian.'

  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 850 })
    for (const [path, name] of routes) {
      await page.goto(root + path)
      await heading(name).waitFor()
      if (path === '/products') await page.getByText(sampleNotice).waitFor()
      check(await page.getByRole('link', { name, exact: true }).getAttribute('aria-current') === 'page', 'Navigasi aktif')
      check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow pada ' + path + ' ' + width)
    }
  }

  // Alur manual harus berfungsi sebelum satu pun permintaan klasifikasi.
  let requests = 0
  page.on('request', request => { if (request.url().endsWith('/api/mood/classify')) requests++ })
  await radio('Segar').focus()
  await page.keyboard.press('Space')
  await page.keyboard.press('ArrowRight')
  check(await radio('Manis').isChecked(), 'Pilihan keyboard')
  for (const choice of ['Manis', 'Segar', 'Creamy', 'Hangat', 'Ringan', 'Non-kopi']) {
    await radio(choice).check()
    await show.click()
    await page.getByText(sampleNotice).waitFor()
    const expected = products.filter(item => item.preferences.includes(choice)).map(item => item.name)
    const names = await page.getByRole('heading', { level: 3 }).allTextContents()
    check(expected.length > 0 && JSON.stringify(expected) === JSON.stringify(names), 'Hasil untuk ' + choice)
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Rekomendasi meluap')
  }
  check(requests === 0, 'Mode manual menghubungi AI')
  await page.getByRole('link', { name: 'Lihat menu' }).click()
  await heading('Produk').waitFor()
  await page.getByText(sampleNotice).waitFor()
  check(await page.getByRole('heading', { level: 2 }).count() === products.length, 'Jumlah menu di halaman Produk')
  await page.goBack()
  await analyze.click()
  await page.getByText('Tulis suasana hatimu terlebih dahulu.').waitFor()
  await story.fill('a'.repeat(501))
  await analyze.click()
  await page.getByText('Gunakan maksimal 500 karakter.').waitFor()
  check(requests === 0, 'Input tidak valid terkirim')

  // Respons buatan pada bagian ini khusus untuk cabang kondisi UI.
  let reply = { label: 'Happy', score: 0.9, inferenceTimeMs: 1 }
  await page.route(api, route => route.fulfill({ json: reply }))
  await story.fill('a'.repeat(500))
  await analyze.click()
  await page.getByText('Perkiraan emosi: Senang').waitFor()
  check(await radio('Segar').isChecked(), 'Preferensi usulan')
  await radio('Hangat').check()
  let menu = [{ id: 'uji', name: 'Fixture QA', preferences: ['hangat'] }]
  await page.route(catalog, route => route.fulfill({ json: menu }))
  await show.click()
  await heading('Fixture QA').waitFor()
  await radio('Non-kopi').check()
  await show.click()
  await page.getByText('Belum ada menu dengan preferensi non-kopi.').waitFor()
  menu = {}
  await radio('Manis').check()
  await show.click()
  await page.getByText('Katalog belum dapat dimuat.').waitFor()
  menu = []
  await button('Muat ulang katalog').click()
  await page.getByText('Katalog masih kosong.', { exact: false }).waitFor()

  for (const [label, score] of [['Neutral', 0.91], ['Happy', 0.4]]) {
    reply = { label, score, inferenceTimeMs: 1 }
    await analyze.click()
    await page.getByText(/Silakan pilih sendiri/).waitFor()
    check(await show.isDisabled(), 'Preferensi perlu dipilih manual')
  }
  await page.unroute(catalog)
  await page.unroute(api)
  await page.route(api, route => route.abort('failed'))
  await analyze.click()
  await page.getByText(/Analisis belum tersedia/).waitFor()
  await radio('Ringan').check()
  await show.click()
  await heading('Americano Hangat').waitFor()
  await page.unroute(api)
  let held
  await page.route(api, route => { held = route })
  await analyze.click()
  await button('Menganalisis…').waitFor()
  await page.getByText(/Analisis kehabisan waktu/).waitFor({ timeout: 22000 })
  await held.abort().catch(() => {})
  const pendingRequest = page.waitForRequest('**/api/mood/classify')
  await analyze.click()
  await pendingRequest
  await radio('Creamy').check()
  await held.fulfill({ json: { label: 'Happy', score: 1, inferenceTimeMs: 1 } }).catch(() => {})
  check(await radio('Creamy').isChecked(), 'Respons terlambat mengganti pilihan')
  await button('Coba lagi dari awal').click()
  check(await story.inputValue() === '' && await show.isDisabled(), 'Reset')
  check(await story.evaluate(element => element === document.activeElement), 'Fokus setelah reset')
  check(errors.length === 0, errors.join(', '))
  await page.unrouteAll({ behavior: 'wait' })
  await page.goto(brew)
  return 'Lulus: 15 kombinasi rute/viewport, enam preferensi dengan katalog demo, keyboard, validasi, fallback, timeout, pembatalan, dan reset.'
}
