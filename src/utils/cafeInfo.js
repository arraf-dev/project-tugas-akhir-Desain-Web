export const CAFE_INFO = {
  name: 'Cafe Jawara FT UNY',
  tagline: 'Coffee & Eatery di Lingkungan Fakultas Teknik UNY',
  address: 'Kompleks Fakultas Teknik Universitas Negeri Yogyakarta, Karangmalang, Depok, Sleman, Yogyakarta',
  hoursLabel: '08.00–21.00 WIB',
  openHour: 8,
  closeHour: 21,
  estimatedPrepMinutes: '10–15 menit',
  story:
    'Cafe Jawara FT UNY hadir sebagai ruang singgah mahasiswa, dosen, dan pengunjung untuk menikmati kopi racikan, minuman non-kopi, camilan hangat, hingga makanan berat dengan harga terjangkau mulai Rp5.000.',
}

export const CAFE_CHANNELS = {
  whatsapp: 'https://wa.me/6282146256037?text=Halo%20Barista%20Cafe%20Jawara%2C%20saya%20butuh%20bantuan%20terkait%20pesanan.',
  whatsappDisplay: '+62 821-4625-6037',
  instagram: 'https://www.instagram.com/cafe.jawara/',
  instagramHandle: '@cafe.jawara',
  gofood: 'https://gofood.co.id/sleman/restaurant/cafe-jawara-ft-uny-bc7e3b8d-14e1-4f36-8eb7-b9643640dd15',
  googleMaps: 'https://maps.google.com/?q=Fakultas+Teknik+Universitas+Negeri+Yogyakarta',
}

export const CAFE_FACILITIES = [
  {
    id: 'area-sejuk',
    title: 'Area Sejuk',
    description: 'Pilihan ruang Indoor ber-AC dan Semi-Outdoor rindang untuk diskusi maupun nugas santai.',
  },
  {
    id: 'harga-terjangkau',
    title: 'Harga Mulai Rp5.000',
    description: 'Pilihan kopi, teh, camilan, dan makanan berat ramah kantong mahasiswa.',
  },
  {
    id: 'wifi-stopkontak',
    title: 'Wi-Fi & Stopkontak',
    description: 'Koneksi internet stabil dan stopkontak tersedia di setiap area meja belajar.',
  },
]

export const ORDER_AREAS = [
  { key: 'indoor', label: 'Indoor' },
  { key: 'semi-outdoor', label: 'Semi-Outdoor' },
  { key: 'pickup', label: 'Pick-up Kasir' },
]

export const PAYMENT_METHODS = [
  { key: 'QRIS', label: 'QRIS', description: 'Scan kode QRIS di meja atau kasir' },
  { key: 'Bayar di Kasir', label: 'Bayar di Kasir', description: 'Pembayaran tunai atau non-tunai langsung di kasir' },
]

export const ORDER_STATUS_STEPS = [
  { step: 1, title: 'Pesanan Diterima', description: 'Pesanan telah masuk ke sistem kasir Cafe Jawara.' },
  { step: 2, title: 'Sedang Dibuat Barista', description: 'Barista dan dapur sedang menyiapkan pesanan Anda.' },
  { step: 3, title: 'Diantar ke Meja', description: 'Pesanan siap dinikmati atau sedang diantar ke meja Anda.' },
]

export const DEFAULT_TABLES = [
  { id: 'in-1', label: 'IN-01', area: 'indoor', status: 'available' },
  { id: 'in-2', label: 'IN-02', area: 'indoor', status: 'occupied' },
  { id: 'in-3', label: 'IN-03', area: 'indoor', status: 'available' },
  { id: 'in-4', label: 'IN-04', area: 'indoor', status: 'available' },
  { id: 'in-5', label: 'IN-05', area: 'indoor', status: 'occupied' },
  { id: 'in-6', label: 'IN-06', area: 'indoor', status: 'available' },
  { id: 'so-1', label: 'SO-01', area: 'semi-outdoor', status: 'available' },
  { id: 'so-2', label: 'SO-02', area: 'semi-outdoor', status: 'available' },
  { id: 'so-3', label: 'SO-03', area: 'semi-outdoor', status: 'occupied' },
  { id: 'so-4', label: 'SO-04', area: 'semi-outdoor', status: 'available' },
  { id: 'so-5', label: 'SO-05', area: 'semi-outdoor', status: 'available' },
  { id: 'so-6', label: 'SO-06', area: 'semi-outdoor', status: 'occupied' },
]

const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

export function formatRupiah(amount) {
  if (!Number.isFinite(amount)) return 'Rp0'
  return rupiahFormatter.format(amount)
}

export function getOperationalStatus(now = new Date()) {
  const formatter = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
  const parts = formatter.formatToParts(now)
  const hour = Number(parts.find(part => part.type === 'hour')?.value ?? now.getHours())
  const minute = Number(parts.find(part => part.type === 'minute')?.value ?? now.getMinutes())
  const totalMinutes = hour * 60 + minute
  const isOpen = totalMinutes >= CAFE_INFO.openHour * 60 && totalMinutes < CAFE_INFO.closeHour * 60

  return {
    isOpen,
    statusLabel: isOpen ? 'Buka' : 'Tutup',
    hoursLabel: CAFE_INFO.hoursLabel,
    currentWibTime: `${String(hour).padStart(2, '0')}.${String(minute).padStart(2, '0')} WIB`,
  }
}

export function getSeatAvailability(tablesData = DEFAULT_TABLES) {
  const indoorTables = tablesData.filter(table => table.area === 'indoor')
  const semiOutdoorTables = tablesData.filter(table => table.area === 'semi-outdoor')

  const indoorAvailable = indoorTables.filter(table => table.status === 'available').length
  const semiOutdoorAvailable = semiOutdoorTables.filter(table => table.status === 'available').length

  return {
    indoor: { available: indoorAvailable, total: indoorTables.length },
    semiOutdoor: { available: semiOutdoorAvailable, total: semiOutdoorTables.length },
    totalAvailable: indoorAvailable + semiOutdoorAvailable,
    totalSeats: indoorTables.length + semiOutdoorTables.length,
  }
}

export function generateOrderCode(now = new Date()) {
  const year = now.getFullYear()
  const suffix = String(Math.floor(10 + Math.random() * 90))
  return `#JWR-${year}-${suffix}`
}

export function generateQueueNumber() {
  const number = Math.floor(1 + Math.random() * 40)
  return `A-${String(number).padStart(2, '0')}`
}
