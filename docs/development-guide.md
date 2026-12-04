# Panduan pengembangan

## Menjalankan proyek

Pasang Git dan Node.js 22.13+ pada seri 22 atau Node.js 24+. Ikuti [langkah clone di README](../README.md#setup-lokal), lalu jalankan `npm ci` untuk menginstal dependency sesuai lockfile. Jalankan `npm run dev` dan buka URL yang dicetak Vite.

| Perintah | Kegunaan |
|---|---|
| `npm ci` | Instalasi bersih berdasarkan lockfile |
| `npm install` | Menambah atau memperbarui dependency yang disepakati |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run lint` | Memeriksa kode JavaScript dan JSX |
| `npm run build` | Membuat build produksi di `dist/` |
| `npm run preview` | Memeriksa hasil build secara lokal |

## Menempatkan kode

- Simpan UI bersama di `src/components/` dan layout halaman di `src/layouts/`. Pakai `MainLayout` dan `Outlet` agar semua halaman memakai navigasi dan footer yang sama.
- Simpan tampilan masing-masing rute di `src/pages/`. Daftarkan rute di `App.jsx` dan gunakan `NavLink` atau `Link` untuk navigasi internal.
- Simpan aset yang diimpor JavaScript di `src/assets/`. Simpan aset publik berizin di `public/images/`. Pakai `src/hooks/` dan `src/utils/` saat ada logika yang perlu dipakai ulang.
- Gunakan `src/index.css` untuk Tailwind, styling global, dan token yang disepakati UI/UX Lead. Pastikan fokus keyboard terlihat dan layout terbaca tanpa gulir horizontal.
- Gunakan PascalCase untuk nama komponen dan berkas JSX, serta camelCase untuk fungsi dan variabel. Ikuti indentasi dua spasi, kutip tunggal pada JavaScript, dan gaya tanpa titik koma.

## Data katalog dan hosting

`public/data/menu.json` dimulai dengan `[]`. Frontend B mengisi dan membaca file itu setelah struktur dan data mitra disepakati. Untuk hosting di subfolder, gunakan base URL Vite ketika membentuk URL menuju aset dan data publik.

`BrowserRouter` mendukung URL langsung seperti `/products`. Ketika deployment dipilih, atur hosting agar rute aplikasi yang bukan berkas statis memuat `index.html`, dan uji ulang saat membuka serta memuat ulang rute tersebut. Jika hosting memakai subfolder, selaraskan `base` Vite dengan `basename` router.

Sebelum membuka PR, jalankan lint dan build. Jika mengubah antarmuka, uji navigasi keyboard dan ukuran 375, 768, serta 1280 piksel. Catat hasil dan keterbatasannya di PR.
