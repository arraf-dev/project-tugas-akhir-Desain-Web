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

## Mood Brew di branch Testing-Model

Diuji 7 Desember 2026 di Windows, Node 24.16.0, npm 12.0.1 dan Chrome melalui Playwright. Worktree dimulai dari `foundation/project-lead` pada `ee01b23`. Katalog repo berisi `[]` sepanjang pengujian.

| Pemeriksaan | Hasil yang diamati |
|---|---|
| `npm ci`, `npm run lint`, `npm run build` | Instalasi berhasil. Lint dan build lulus sebelum dan sesudah integrasi. Build memisahkan JS dan CSS Mood Brew dari halaman utama. |
| `node --test tests/mood-brew.test.js` | 4/4 lulus. Ambang termasuk batas 0,60, pemetaan label, data tidak valid dan pencocokan tag eksplisit diperiksa. Nama produk saja tidak menghasilkan rekomendasi. |
| `npm run dev -- --host 127.0.0.1 --port 5178 --strictPort`, Playwright `run-code --filename=tests/mood-brew.browser.js` | 5 rute × 3 viewport (375, 768, 1280 px) lulus. Judul dan navigasi aktif benar, tanpa gulir horizontal. Verifikasi visual tambahan memakai tangkapan layar desktop/mobile. |
| Interaksi keyboard dan validasi | Space/panah memilih rasa. Input kosong dan 501 karakter tertahan sebelum request. 500 karakter dapat dikirim. Reset mengosongkan input dan memulihkan fokus. |
| Mode manual dengan service berhenti | Kegagalan koneksi nyata ke port 8000 memunculkan pesan. Pilih Segar, konfirmasi, dan buka katalog kosong berhasil. Memilih rasa dari awal menghasilkan nol request klasifikasi. |
| Skenario terkontrol di browser | Fixture menguji hasil tinggi yang bisa ditimpa, Neutral, skor rendah, satu produk cocok, tidak ada kecocokan, data katalog rusak dan retry. Menahan respons sampai batas 15 detik memunculkan fallback. Memilih rasa ketika request masih berjalan mempertahankan pilihan pengguna. Tidak ada exception JavaScript yang tidak tertangani. |
| `npm run preview -- --host 127.0.0.1 --port 4178 --strictPort` | Build produksi tanpa URL API membuka dan memuat ulang kelima rute. Halaman menjelaskan mode manual sejak awal. Tautan langsung ke pilihan rasa, katalog kosong, dan fokus radio setelah reset berfungsi. Browser tidak mengirim teks ke API. |
| `python tests/check_mood_api.py --url http://127.0.0.1:8018 --unavailable` | Cache kosong dengan Hub offline menghasilkan 503 pada health dan klasifikasi. Field tidak ada, spasi saja, kosong, angka dan 501 karakter menghasilkan 422 tanpa menggemakan input. |
| `python -m unittest discover -s services/mood-inference -v` | 2/2 lulus dengan classifier uji. Error inferensi menjadi 503. Timeout menjadi 504, proses yang masih berjalan mempertahankan slot, lalu permintaan berikutnya diterima setelah slot bebas. |
| Service asli, `python tests/check_mood_api.py` | Health 200, device `cpu`. Lima skenario validasi memberi 422. Tiga input valid memberi 200 dan tiga field sesuai kontrak. |
| Browser ke service asli | Chrome mengirim teks slang ke port 8000 dan menerima `Anger`, skor 0,994375, dalam 274,89 ms inferensi. Halaman menampilkan Marah dan memilih Ringan. Mengubahnya ke Manis, melihat katalog kosong, kemudian membuka Produk berhasil. |

### Inferensi pada CPU

Checkpoint revisi `928a5184bd286ff19dc51b4633f725432bba15b6`, SHA-256 `026000d8c8eaef6f9b9e1d2a0b81b409dfb5188fa0eae7643100639c008ec247`. Bobot classifier berukuran 6 × 1024 dan startup memverifikasi tensor logits berukuran 1 × 6. Urutan aktual indeks 0–5 adalah Sadness, Anger, Love, Fear, Happy, Neutral. Inferensi menggunakan cache lokal dengan Hub offline, Python 3.12.13, Transformers 5.26.0, Hugging Face Hub 2.6.0 dan PyTorch 2.15.0.

| Input uji | Label | Skor softmax | Durasi inferensi |
|---|---|---:|---:|
| Saya senang karena tugas kuliah saya selesai tepat waktu. | Happy | 0,991719 | 340,36 ms |
| Duh, kesel banget, udah nunggu lama malah batal. | Anger | 0,994375 | 240,10 ms |
| 500 karakter, dibentuk oleh skrip uji | Neutral | 0,972586 | 470,45 ms |

Angka di tabel berasal dari satu permintaan per input setelah startup lokal. Pengukuran akurasi membutuhkan kumpulan teks berlabel. Uji ini mencakup CPU dan Chrome desktop dengan emulasi viewport. Pengujian CUDA, ponsel fisik, pembaca layar, dan rekomendasi terhadap menu mitra menunggu pengujian tersendiri.

### Uji ulang dengan menu contoh, 7 Desember 2026

Pengujian ini memakai delapan minuman dalam `public/data/menu.json` di branch `Testing-Model`. Nama, harga, dan tag rasa merupakan data simulasi. Riwayat pengujian di atas memakai katalog kosong sebelum data ini ditambahkan.

| Hasil IndoBERT lokal di browser | Preferensi yang dikonfirmasi | Jumlah minuman contoh yang tampil |
|---|---|---:|
| Happy | Segar | 3 |
| Anger | Ringan | 3 |
| Sadness | Creamy | 4 |
| Fear | Hangat | 3 |
| Love | Manis | 3 |
| Neutral | Non-kopi, dipilih manual | 4 |

Enam permintaan nyata ke `POST /api/mood/classify` mengembalikan HTTP 200 di CPU. Nama dan harga pada setiap kartu sesuai JSON. Tautan **Lihat menu** membuka kedelapan minuman beserta penanda data contoh di halaman Produk. Uji ini memeriksa alur integrasi menggunakan enam kalimat.

- `node --test tests/mood-brew.test.js` lulus 5/5, termasuk pemeriksaan cakupan enam preferensi dan harga rupiah pada data demo.
- `npm run lint` dan `npm run build` lulus. JSON di `dist/data/menu.json` identik dengan sumber di `public/data/`.
- Playwright pada `http://127.0.0.1:5178` menguji 5 rute di 375, 768, dan 1280 piksel. Keenam pilihan manual sesuai katalog. Fixture terpisah tetap menguji katalog kosong, tidak cocok, dan rusak.
- `python tests/check_mood_api.py` lulus dengan model aktif. `python -m unittest discover -s services/mood-inference -v` lulus 2/2 untuk penanganan kegagalan service.
