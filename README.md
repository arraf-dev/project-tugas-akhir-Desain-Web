# PBL Disain Web — Website Coffee Shop

Proyek Project-Based Learning (PBL) Disain Web Universitas Negeri Yogyakarta untuk membangun website informasi dan katalog coffee shop yang responsif. Tujuannya memudahkan pengunjung menemukan profil usaha, menu, dan informasi kunjungan.

**Tahap saat ini** adalah fondasi pengembangan. Calon mitra meliputi Coffee Jawara, Jo Kopi, dan Sender Coffee. Pemilihan mitra masih berlangsung. Konten usaha akan diisi setelah data lapangan tervalidasi.

## Teknologi

React, Vite, JavaScript (JSX), Tailwind CSS v4, React Router, ESLint, npm, dan Git/GitHub. Gunakan Node.js 22.13+ pada seri 22 atau Node.js 24+.

## Setup lokal

Selama PR fondasi masih direview, clone langsung dari branch fondasi yang sudah dipublikasikan.

```sh
git clone --branch foundation/project-lead https://github.com/arraf-dev/project-tugas-akhir-Desain-Web.git
cd project-tugas-akhir-Desain-Web
npm ci
npm run dev
```

Buka URL yang dicetak Vite. Setelah PR fondasi digabung, tim bisa clone dari `main`. Gunakan `npm install` saat mengubah dependency dan sertakan perubahan lockfile.

```sh
npm run lint
npm run build
npm run preview
```

Build tersimpan di `dist/`. Preview dipakai untuk memeriksa build secara lokal setelah `npm run build`.

## Struktur folder

```text
src/components/     Navbar dan Footer
src/layouts/        MainLayout dengan Outlet
src/pages/          Kerangka Home, About, Products, Contact
src/assets/         Aset yang diimpor oleh kode
src/hooks/          Hook bersama saat dibutuhkan
src/utils/          Fungsi utilitas saat dibutuhkan
src/index.css       Tailwind dan tempat token global
public/data/        menu.json, menu dan harga contoh untuk eksperimen Testing-Model
public/images/      Aset gambar publik yang sudah diizinkan
docs/               Arsitektur, panduan pengembangan, alur Git, dan hasil uji
```

## Pembagian tim

| Peran | Tanggung jawab | Branch setelah fondasi disetujui |
|---|---|---|
| Project Lead | Koordinasi proyek dan mitra, fondasi, review dan integrasi PR | `foundation/project-lead` dipakai untuk PR fondasi |
| UI/UX Lead | Riset, wireframe, mockup, token dan desain visual | `design/ui-ux` |
| Frontend A | Beranda, Tentang, Navbar, Footer, layout dan responsivitas | `feature/home-about` |
| Frontend B | Produk, Kontak, data katalog, interaksi dan validasi form | `feature/products-contact` |
| QA & Dokumentasi | Pengujian fungsi dan responsivitas, dokumentasi teknis dan laporan | `qa/documentation` |

`main` adalah branch stabil. Setelah fondasi disetujui dan tersedia di `main`, buat branch per peran dari `main` terbaru, lakukan perubahan, lalu buka PR untuk diulas. Ikuti [panduan Git dan PR](docs/git-workflow.md).

## Tahapan PBL

1. Minggu 1 menyiapkan fondasi, wawancara pemilik, pegawai dan pelanggan, serta analisis dan rancangan.
2. Minggu 2 mengembangkan empat halaman dari konten tervalidasi dan melakukan pengujian awal.
3. Minggu 3 memperbaiki temuan, menyiapkan deployment, dokumentasi dan presentasi.

Halaman final mencakup Beranda dengan profil singkat dan produk unggulan, Tentang dengan profil usaha, Produk dengan katalog dari JSON, dan Kontak dengan informasi kunjungan serta form tervalidasi. Rekomendasi menu ada dalam daftar fitur opsional tim.

## Referensi proyek

- [Dokumen Perancangan](https://docs.google.com/document/d/1WwivPVjqX3xyllockqHMDHIPpvUPfdX1YAtfOjgvPUE/edit)
- [Trello Kelompok](https://trello.com/b/OYt7AA1N/pbl-disain-web-dashboard-project-akhir)
- [Diagram Arsitektur FigJam](https://www.figma.com/board/6nAmFpAiTc1yfWHUeQ5cDz)
- [Ringkasan proyek](docs/project-overview.md)
- [Panduan pengembangan](docs/development-guide.md)
- [Hasil uji fondasi](docs/testing.md)
- [Menjalankan dan menguji Mood Brew di branch Testing-Model](docs/mood-brew.md)
