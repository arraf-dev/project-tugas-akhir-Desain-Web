# Alur Git dan GitHub

`main` adalah branch stabil. `foundation/project-lead` menampung starter untuk review. Setelah fondasi digabung ke `main`, anggota mulai dari `main` terbaru. Nama branch per peran tersedia di [README](../README.md#pembagian-tim).

## Membuat branch tugas

```sh
git clone https://github.com/arraf-dev/project-tugas-akhir-Desain-Web.git
cd project-tugas-akhir-Desain-Web
git switch main
git pull --ff-only origin main
git switch -c feature/home-about
npm ci
```

Gunakan nama branch sesuai peran atau tugas yang sudah disepakati. Untuk review fondasi sebelum merge, anggota dapat mengikuti langkah clone branch fondasi di README.

## Membuat commit dan push

1. Ambil tugas dari Trello dan pastikan cakupannya sesuai pembagian tim.
2. Jalankan lint, build, dan pengujian yang relevan.
3. Gunakan `git status` dan `git diff` untuk meninjau perubahan. Stage hanya file yang berkaitan dengan tugas.
4. Periksa `git diff --cached` sebelum membuat commit.

```sh
git add src/pages/Home.jsx
git diff --cached
git commit -m "feat: tambah bagian profil pada beranda"
git push -u origin feature/home-about
```

Gunakan akun dan identitas Git masing-masing. Jauhkan kredensial, data pribadi narasumber, `node_modules/`, dan `dist/` dari commit.

## Sinkronisasi dan review

Sebelum review, ambil perubahan terbaru dengan `git fetch origin`. Jika branch tugas tertinggal, jalankan `git merge origin/main` di branch tugas, selesaikan konflik bersama pemilik file terkait, lalu uji ulang dan push.

Buka Pull Request menuju `main`. Jelaskan hasil, tautkan kartu Trello yang relevan, dan sertakan hasil lint, build, serta bukti perubahan antarmuka jika ada. Minta satu rekan meninjau. Project Lead memeriksa kesiapan integrasi dan melakukan merge setelah review. Hindari force push pada branch yang dipakai bersama.
