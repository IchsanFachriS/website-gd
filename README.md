# Website Teknik Geodesi & Geomatika ITB

Kode website [gd.fitb.itb.ac.id](https://gd.fitb.itb.ac.id), dibuat dengan React, TypeScript, dan Vite.

**Pengelola baru? Mulai dari [docs/PANDUAN-PENGELOLA.md](docs/PANDUAN-PENGELOLA.md).**

## Menjalankan di laptop

Butuh Node.js 20.

```bash
npm ci           # pasang dependensi (sekali saja, atau setelah package.json berubah)
npm run dev      # buka alamat yang muncul di terminal
npm run build    # cek tipe dan build ke dist/
```

Data dari backend (banner, prestasi, kelompok keahlian) tidak tersedia di laptop. Banner dan kelompok keahlian memakai isi cadangan dari kode, sedangkan daftar prestasi kosong.

## Struktur folder

```
public/img/            Gambar. JANGAN pindah atau ganti nama: database juga merujuk ke sini
scripts/               Skrip deploy yang dijalankan server
docs/                  Panduan pengelola
src/
├── main.tsx           Titik masuk
├── App.tsx            Kerangka: header, isi halaman, footer
├── PageRouter.tsx     Kunci halaman -> komponen halaman
├── config/
│   ├── navigation.ts  Susunan menu utama
│   ├── routes.ts      Kunci halaman -> alamat URL
│   ├── seo.ts         Judul dan deskripsi untuk Google
│   └── emailjs.ts     Akun pengirim form kontak
├── i18n/              SEMUA TEKS: en.ts (Inggris) dan id.ts (Indonesia)
├── pages/             Satu folder per menu: home, profile, academics, research, student-affairs, contact
├── components/
│   ├── layout/        Header dan footer
│   └── shared/        Dipakai banyak halaman (breadcrumb, judul halaman, "coming soon")
├── services/          Pengambil data dari backend PHP
├── styles/            CSS. main.css mengatur urutan file, dan urutannya penting
├── types/             Tipe TypeScript
└── utils/             Fungsi bantu
```

`@/` di baris impor berarti folder `src/`.

## Deploy

Push ke `main` otomatis tayang di situs dalam sekitar 5-10 menit. Penjelasannya ada di panduan pengelola.
