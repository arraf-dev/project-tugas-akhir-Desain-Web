# Hasil uji fondasi

Pemeriksaan dilakukan pada 4 Desember 2026 dengan Windows, Node.js 24.16.0, npm 12.0.1, dan Chromium melalui Playwright.

| Pemeriksaan | Hasil |
|---|---|
| `npm install` dan `npm ci` | Lulus. Instalasi akhir melaporkan 0 kerentanan setelah `cross-spawn`, dependency tidak langsung dari ESLint, diperbarui di lockfile. |
| `npm run lint` | Lulus tanpa peringatan. |
| `npm run build` | Lulus. Vite menghasilkan `dist/`. |
| `npm run dev -- --host 127.0.0.1 --port 5175 --strictPort` | Lulus pada 12 kombinasi dari empat rute dan tiga lebar layar (375, 768, 1280 piksel). Tidak ada gulir horizontal. Halaman hanya berisi judul di area utama. Navbar, footer, dan utilitas Tailwind tampil. |
| Navigasi dan fokus | Keempat tautan dapat diaktifkan dengan keyboard, `aria-current` menandai tautan aktif, tombol kembali browser berfungsi, dan skip link mengalihkan fokus ke konten utama. Rute tak dikenal menampilkan pesan yang sesuai. |
| `npm run preview -- --host 127.0.0.1 --port 4175 --strictPort` | Keempat rute dapat dibuka langsung dan dimuat ulang dari build produksi lokal. |
| `/data/menu.json` | Dev dan preview mengembalikan HTTP sukses dan isi `[]`. |
| Console browser | Tidak ditemukan console error atau page error pada skenario uji. |

Hasil ini mencakup fondasi lokal di Chromium. Pemeriksaan hosting publik, perangkat fisik, serta fitur katalog dan kontak dilakukan saat bagian tersebut dikembangkan.
