# KarirKu – Website Informasi Lowongan Magang dan Pekerjaan

## Identitas
- **Nama / NIM:** _(fadis rindu sayidina_241091700075)_
- **Nomor absensi / Tema:** 7 – Website Informasi Lowongan Magang dan Pekerjaan
- **Mata kuliah:** Pemrograman Web 1 (UAS Ganjil 2026/2027), Universitas Pamulang Kampus Serang

## Deskripsi dan tujuan
KarirKu membantu mahasiswa dan fresh graduate menemukan lowongan magang dan pekerjaan: nama perusahaan, persyaratan, lokasi, dan tenggat pendaftaran, lalu melamar lewat formulir (simulasi, tanpa backend).

## Fitur utama
- Daftar lowongan dari file JSON via AJAX, dengan pesan sukses/gagal.
- Pencarian (keyup) dan filter jenis (Magang/Pekerjaan).
- Detail persyaratan per lowongan (slide toggle) dan hitung mundur tenggat.
- Formulir lamaran dengan validasi (nama, email, telepon, lowongan, tanggal, alasan) dan notifikasi.
- Tabel pelamar: tambah, hapus, tersimpan di localStorage.
- Responsif untuk komputer dan smartphone.

## Teknologi
HTML5 semantik, CSS3 (grid, media query), JavaScript, jQuery 3.7 (CDN), AJAX (`$.ajax`) dengan data JSON.

## Struktur folder
```
karirku/
├── index.html
├── css/style.css
├── js/app.js
├── data/lowongan.json
├── img/
└── README.md
```

## Cara menjalankan
AJAX tidak berjalan jika `index.html` dibuka langsung (file://). Gunakan salah satu:
1. Ekstensi **Live Server** di VS Code → klik *Go Live*; atau
2. `python -m http.server 8000` lalu buka `http://localhost:8000`; atau
3. Publikasikan lewat **GitHub Pages**.

## Tautan
- Website: _(isi tautan GitHub Pages)_
- Video tutorial: _(isi tautan video)_

## Screenshot
_(tambahkan screenshot tampilan desktop dan mobile di folder `img/` lalu tautkan di sini)_
