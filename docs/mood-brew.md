# Mood Brew

Eksperimen lokal di branch `Testing-Model` untuk website Cafe Jawara FT UNY. Pengunjung boleh menulis suasana hati dalam bahasa Indonesia atau langsung memilih preferensi minuman. Saran rasa dapat diubah sebelum mencari menu. Empat halaman fondasi tetap dapat dibuka saat layanan model berhenti.

## Menjalankan frontend

Dari worktree `Testing-Model`, gunakan Node 22.13+ pada seri 22 atau Node 24+. Di PowerShell jalankan:

```powershell
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Buka `http://127.0.0.1:5173/mood-brew`. Untuk mencoba alur manual, pilih **Segar** lalu **Lihat rekomendasi**. Espresso Tonik, Teh Melati Dingin, dan Lemon Madu Dingin muncul. Tekan **Lihat menu** untuk membuka kedelapan minuman contoh beserta harga di halaman Produk. Keenam preferensi memiliki kecocokan.

## Menjalankan IndoBERT lokal

Buka terminal kedua di worktree yang sama. Contoh Windows berikut memakai Python 3.12. Di Linux/macOS gunakan `python3.12 -m venv .venv` dan `.venv/bin/python`.

```powershell
py -3.12 -m venv .venv
.venv\Scripts\python.exe -m pip install -r services/mood-inference/requirements.txt
.venv\Scripts\python.exe -m uvicorn app:app --app-dir services/mood-inference --host 127.0.0.1 --port 8000 --no-access-log
```

Pada startup pertama, Hugging Face mengunduh tokenizer dan checkpoint Safetensors sekitar 1,34 GB ke cache lokal. Tunggu sampai `GET /health` mengembalikan 200. Model dimuat satu kali per proses. Gunakan satu worker. PyTorch memakai CUDA jika build dan driver mendukungnya, atau CPU. Sesudah cache lengkap, `HF_HUB_OFFLINE=1` memungkinkan operasi lokal tanpa jaringan. Untuk mencoba lagi setelah kegagalan startup, perbaiki akses/cache lalu mulai ulang service.

Pada komputer pengujian, cache terverifikasi sudah ada di drive D. Untuk menggunakannya kembali, atur `$env:HF_HOME='D:\.cache\mood-brew\huggingface'` dan `$env:HF_HUB_OFFLINE='1'` di terminal service sebelum menjalankan Uvicorn.

| Variabel | Tempat | Kegunaan |
|---|---|---|
| `VITE_MOOD_API_URL` | Frontend, sebelum dev/build | URL dasar service. Default dev `http://127.0.0.1:8000`. Nilai kosong menonaktifkan analisis otomatis. Build produksi memakai mode manual jika URL belum diisi. |
| `VITE_MOOD_CONFIDENCE_THRESHOLD` | Frontend, sebelum dev/build | Angka 0–1 dengan titik desimal. Default `0.60`, ambang heuristik prototipe. |
| `MOOD_ALLOWED_ORIGINS` | Proses Python | Daftar origin frontend yang dipisahkan koma. Default localhost dan 127.0.0.1 pada port 5173. Untuk port 5178 set `$env:MOOD_ALLOWED_ORIGINS='http://127.0.0.1:5178,http://localhost:5178'` sebelum memulai service. |
| `HF_HOME`, `HF_HUB_OFFLINE` | Proses Python | Lokasi cache dan opsi offline Hugging Face. Gunakan lokasi cache yang sama saat memulai ulang. |
| `HF_TOKEN` | Proses Python, opsional | Model bersifat publik. Jika diperlukan untuk akses Hub, simpan token hanya pada environment proses Python. |

## Alur dan struktur

1. `src/pages/MoodBrew.jsx` mengelola teks, prediksi, pilihan, dan konfirmasi. Rute dimuat saat dibuka. `src/features/mood-brew/api.js` mengirim permintaan hanya setelah tombol analisis ditekan. Mengedit teks, memilih rasa, reset, atau keluar halaman membatalkan permintaan yang tertunda.
2. `services/mood-inference/classifier.py` memakai tokenizer dan checkpoint pada revisi tetap, Safetensors dan `trust_remote_code=False`. Saat startup, service memeriksa pemuatan bobot, peta label, dan bentuk logits melalui inferensi singkat. Saat klasifikasi, model berjalan dengan `eval()` dan `torch.inference_mode()`. Label diambil dari `model.config.id2label` menggunakan indeks dengan probabilitas softmax tertinggi.
3. `src/features/mood-brew/recommendations.js` mengusulkan Segar untuk Happy, Creamy untuk Sadness, Ringan untuk Anger, Hangat untuk Fear, dan Manis untuk Love. Untuk Neutral, label tak dikenal, atau skor di bawah ambang, pengguna memilih sendiri. Enam preferensi manual juga mencakup Non-kopi. Hubungan emosi dan rasa adalah hipotesis desain. Skor softmax tidak mengukur kondisi emosional seseorang.
4. Halaman Produk dan hasil Mood Brew memakai `src/components/MenuList.jsx`. Keduanya membaca `public/data/menu.json` melalui `src/utils/menu.js`. Setiap item memiliki `id` dan `name`. Atribut opsional `preferences` berisi tag yang boleh dicocokkan, dan `price` adalah angka rupiah. Seluruh data demo memakai `isSample: true` sehingga antarmuka menandai nama dan harga sebagai contoh. Ganti data contoh setelah menu mitra tervalidasi. Skenario katalog kosong, tidak cocok, dan rusak memakai fixture di tes browser.

## Kontrak HTTP

| Rute | Permintaan dan respons |
|---|---|
| `GET /health` | 200 dengan `status: ready` dan `device` jika model siap. 503 jika gagal dimuat. |
| `POST /api/mood/classify` | JSON dengan `text` berupa string 1–500 karakter, termasuk spasi pada batas panjang. Teks yang seluruhnya spasi ditolak. Respons 200 berisi `label`, `score` (0–1), dan `inferenceTimeMs` (durasi lokal tokenisasi sampai hasil tersedia). |
| Kegagalan | 422 untuk input tidak valid, 503 untuk model gagal dimuat, sibuk, atau inferensi gagal, dan 504 jika inferensi melewati 12 detik. Browser berhenti menunggu setelah 15 detik. Satu inferensi yang masih bekerja tetap menempati slot sampai selesai. |

Teks dikirim ke service yang dikonfigurasi hanya ketika pengunjung meminta analisis. Aplikasi tidak menyediakan penyimpanan cerita, riwayat, atau log isi permintaan. Respons validasi tidak menyalin input pengguna.

## Berkas untuk review

| Perubahan | Berkas |
|---|---|
| Rute dan navigasi diperbarui | `src/App.jsx`, `src/components/Navbar.jsx` |
| Halaman dan logika baru | `src/pages/MoodBrew.jsx` dan `src/features/mood-brew/` yang berisi `api.js`, `recommendations.js`, `MenuResults.jsx`, `mood-brew.css` |
| Aset lokal baru | `src/assets/mood-brew-coffee.webp`, `src/assets/instrument-serif/{regular,italic}.woff2`, `public/licenses/instrument-serif.txt` |
| Service baru | `services/mood-inference/` yang berisi `app.py`, `classifier.py`, `requirements.txt`, `test_service.py` |
| Pemeriksaan baru | `tests/mood-brew.test.js`, `tests/mood-brew.browser.js`, `tests/check_mood_api.py` |
| Konfigurasi dan dokumentasi | `.gitignore`, `eslint.config.js`, `README.md` dan `docs/testing.md` diperbarui. Panduan ini ditambahkan sebagai `docs/mood-brew.md`. |

## Mengulang pengujian

```powershell
node --test tests/mood-brew.test.js
.venv\Scripts\python.exe -m unittest discover -s services/mood-inference -v
npm run lint
npm run build
py -3.12 tests/check_mood_api.py
```

Perintah terakhir membutuhkan service dengan model siap. Untuk menguji model gagal dimuat, mulai proses terpisah dengan cache kosong, `HF_HUB_OFFLINE=1` dan port 8018, lalu jalankan `py -3.12 tests/check_mood_api.py --url http://127.0.0.1:8018 --unavailable`.

Untuk skenario browser, jalankan frontend dev lalu:

```powershell
npx --package @playwright/cli playwright-cli -s=mood-brew open http://127.0.0.1:5173/mood-brew --browser=chrome
npx --package @playwright/cli playwright-cli -s=mood-brew run-code --filename=tests/mood-brew.browser.js
```

Skrip browser memeriksa rute, viewport, keyboard, validasi dan fallback. Sebagian respons API dan menu dalam skrip merupakan fixture untuk menguji kondisi UI secara berulang. Uji HTTP di atas menggunakan service sesungguhnya. Bukti pelaksanaan tercatat dalam [hasil pengujian](testing.md).

## Publikasi dan sumber

Frontend statis dapat diterbitkan dengan rewrite rute ke `index.html`. Mode manual berfungsi tanpa URL API. Untuk publikasi analisis otomatis, konfirmasikan aturan mata kuliah dan izin penggunaan checkpoint, siapkan service HTTPS terpisah sesuai kapasitas memori, lalu sesuaikan origin dan URL saat build. Fondasi membatasi backend pada tugas Minggu 1. Panduan resmi dosen untuk penggunaan saat penyerahan belum tersedia di repository. Jika backend dilarang, gunakan mode manual dan evaluasi ukuran unduhan, memori, lisensi, serta waktu inferensi ONNX terkuantisasi di browser sebelum menawarkannya.

Model card yang diperiksa tidak mencantumkan lisensi eksplisit. Google Colab digunakan sebagai acuan eksperimen. [Checkpoint dan model card](https://huggingface.co/thoriqfy/indobert-emotion-classification/tree/928a5184bd286ff19dc51b4633f725432bba15b6) · [Notebook prototipe](https://colab.research.google.com/drive/18480vOYW56EXUg4dqZL15-YvU59Qx-sz)

Foto pembuka adalah ilustrasi kopi karya Freddie Marriage, dirilis dengan CC0 dan disimpan sebagai WebP lokal. [Foto dan lisensi di Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cup_saucer_and_coffee_art_(Unsplash).jpg)
