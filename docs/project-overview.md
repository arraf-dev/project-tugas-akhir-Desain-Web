# Ringkasan proyek

Website ini membantu pelanggan menemukan profil coffee shop, membandingkan menu, dan mencari informasi kunjungan. Proyek dikerjakan untuk mata kuliah PBL Disain Web Universitas Negeri Yogyakarta dengan pembagian lima peran. Data mitra dipublikasikan setelah tim memvalidasinya melalui riset lapangan.

## Arsitektur fondasi

| Rute | Komponen | Isi fondasi |
|---|---|---|
| `/` | `Home` | Judul Beranda |
| `/about` | `About` | Judul Tentang |
| `/products` | `Products` | Judul Produk |
| `/contact` | `Contact` | Judul Kontak |

`BrowserRouter` mengarahkan URL ke halaman melalui `App.jsx`. `MainLayout` menempatkan `Navbar`, area utama dengan `Outlet`, dan `Footer`. Konfigurasi Tailwind ada di `src/index.css`. UI/UX Lead dapat menambahkan token `@theme` di sana setelah arah desain disepakati.

`public/data/menu.json` menampung array kosong untuk katalog. Vite menyajikan berkas tersebut sebagai `/data/menu.json`. Frontend B menyepakati bentuk item dari data yang sudah divalidasi dengan tim sebelum mengisi array. Frontend B kemudian membaca sumber JSON yang sama dengan fetch pada halaman Produk dan menangani kondisi memuat, galat, serta data kosong.

## Batas fondasi

Fondasi frontend menyediakan kerangka halaman, navigasi, layout, dan panduan kolaborasi. Data bisnis, gambar, harga, dan konten halaman menunggu validasi. Desain final menjadi tanggung jawab UI/UX Lead. Tampilan katalog, filter, pengambilan data, dan validasi form menjadi tanggung jawab Frontend B. Backend, database, autentikasi, API eksternal, dan rekomendasi menu berada di luar pengerjaan fondasi.

FigJam menggambarkan alur katalog dan rekomendasi opsional. Rute `/products` menjadi tempat pengembangan katalog, sesuai pembagian tugas. Referensi dapat ditinjau bersama melalui [diagram arsitektur](https://www.figma.com/board/6nAmFpAiTc1yfWHUeQ5cDz) dan [dokumen perancangan](https://docs.google.com/document/d/1WwivPVjqX3xyllockqHMDHIPpvUPfdX1YAtfOjgvPUE/edit).
