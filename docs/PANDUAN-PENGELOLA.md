# Panduan Pengelola Website GD

## Mau mengubah apa?

| Yang diubah | Tempatnya |
|---|---|
| Isi situs: teks, foto, banner, alumni, dosen, mata kuliah, jadwal, prestasi, beasiswa, kontak, tautan | Panel admin di [gd.fitb.itb.ac.id/admin](https://gd.fitb.itb.ac.id/admin), tanpa mengubah kode |
| Isi bawaan (dipakai selama belum diubah dari admin) | `src/i18n/en.ts` **dan** `src/i18n/id.ts`; foto, tautan, dan alumni di `src/config/siteContent.ts` |
| Susunan menu | `src/config/navigation.ts` |
| Judul dan deskripsi di Google | `src/config/seo.ts` |
| Halaman "coming soon" yang isinya sudah siap | hapus dari daftar `COMING_SOON` di `src/config/seo.ts`, supaya masuk Google dan sitemap |
| `robots.txt` | `public/robots.txt` (`sitemap.xml` dibuat otomatis saat build) |
| Menu dan tautan di footer | `src/components/layout/Footer.tsx` |
| Tampilan satu halaman | `src/pages/<menu>/` |
| Warna dan font | `src/styles/01-base.css` |
| Tampilan akhir (menu, slider, tombol, foto judul, kaki halaman) | `src/styles/11-tampilan-akhir.css` |
| Garis saat hover, efek klik, warna tombol | `src/styles/12-interaksi.css` |
| Akun pengirim form kontak | `src/config/emailjs.ts` |

Di `en.ts` dan `id.ts`, ubah hanya teks di dalam tanda kutip. Nama kunci di sebelah kiri harus sama di kedua file.

## Mengubah dan menayangkan

```bash
git pull                      # ambil versi terbaru
npm run dev                   # ubah file, lihat hasilnya di browser
npm run build                 # pastikan tidak ada error
git status                    # pastikan tidak ada file yang tidak sengaja ikut
git add -A
git commit -m "tulis perubahannya"
git push origin main          # tayang otomatis dalam 5-10 menit
```

Membatalkan perubahan terakhir: `git revert HEAD`, lalu `git push origin main`.

## Menambah halaman

1. Buat komponennya di `src/pages/<menu>/`. Contoh paling sederhana: `src/pages/profile/OurHistoryPage.tsx`.
2. Tambahkan teksnya di `src/i18n/en.ts` dan `id.ts`.
3. Tambahkan alamatnya di `src/config/routes.ts`.
4. Tambahkan `case` di `src/PageRouter.tsx`.
5. Tambahkan ke menu di `src/config/navigation.ts`, dan kuncinya di `PAGE_KEYS` pada `src/components/layout/Header.tsx`. Untuk halaman di bawah Profile, tambahkan juga ke `PROFILE_CHILD_PATHS` di `src/config/routes.ts`.
6. Tambahkan judul dan deskripsinya di `src/config/seo.ts`.

Halaman "coming soon" memakai `GenericPage` di `PageRouter.tsx`. Kalau isinya sudah siap, ganti dengan komponen sebenarnya.

## Cara deploy bekerja

```
push ke main -> GitHub Actions build -> branch "deploy" -> cron di cPanel -> public_html
```

- Workflow: `.github/workflows/deploy-cpanel.yml`. Skrip di server: `scripts/cpanel-deploy.sh`.
- Server yang mengambil dari GitHub, karena FTP hosting ITB tidak bisa dihubungi dari luar kampus.
- Branch `deploy` dibuat otomatis. Jangan diedit manual.
- Skrip tidak menghapus file di server, dan tidak menyentuh `.htaccess` atau folder `server/`.

Kalau situs tidak berubah:
1. Buka tab **Actions** di GitHub. Kalau merah, baca error di langkah Build.
2. Kalau hijau, buka `deploy.log` di folder utama akun cPanel (di luar `public_html`), lalu lihat baris terakhir.

## Gambar

- **Jangan pindahkan, ganti nama, atau hapus isi `public/img/`** hanya karena namanya tidak ditemukan di kode. Banner dan foto dosen dirujuk dari database.
- Dua foto hanya ada di server, tidak di repo ini: `img/kk/dosen-srig/srig-2.png` dan `img/alumni/alumni-10.jpeg`. Jangan dihapus dari server.
- Kecilkan gambar sebelum ditambahkan, idealnya di bawah 300 KB.

## Panel admin

- Menu di sisi kiri mengikuti susunan halaman situs. Tiap halaman punya "Teks halaman" dan daftar yang bisa ditambah, diubah, diurutkan, disembunyikan, atau dihapus.
- Perubahan langsung tampil di situs, tanpa push dan tanpa build.
- Salah ubah? Buka **Pengaturan > Riwayat perubahan**, lalu tekan **Pulihkan**.
- Isi dari admin **menimpa** isi bawaan di kode. Bagian yang pernah diubah lewat admin tidak akan ikut berubah kalau kodenya diubah, kecuali dikembalikan dulu ke isi bawaan.
- Judul dan deskripsi di Google tetap diatur di `src/config/seo.ts`.
- Halaman tambahan yang sudah diisi dari admin langsung tampil, tetapi baru masuk Google setelah dihapus dari `COMING_SOON` di `src/config/seo.ts`.
- Teks dari admin langsung tampil di situs. GitHub Actions memeriksanya sekitar tiap 30 menit dan menanam teks terbaru ke HTML, supaya pengunjung baru dan Google juga langsung menerimanya. Kalau jadwalnya dimatikan GitHub karena repo lama tidak aktif, nyalakan lagi di tab Actions.
- Tiap kelompok keahlian dan tiap dosen punya halaman sendiri (`/research/research-groups/...`), dibuat otomatis dari data kelompok keahlian di admin. Dosen baru mendapat halaman, dan halaman dosen yang dihapus ikut hilang, pada pemeriksaan berikutnya. Judul dan deskripsi untuk Google ada di `src/config/seo.ts`.
- Bahasa halaman mengikuti alamatnya: `/academics/` bahasa Inggris, `/id/academics/` bahasa Indonesia. Tombol bahasa berpindah di antara keduanya. Halaman `/id/` dibuat otomatis dari halaman yang sama; judul Google bahasa Inggris ada di `PAGE_SEO_EN`, bahasa Indonesia di `PAGE_SEO` (`src/config/seo.ts`).
- Daftar isi bawaan (`content-defaults.json`) dibuat otomatis saat build dan dibaca oleh admin.
- Kode admin ada di folder `server/` pada server, tidak di repo ini, dan tidak ikut deploy otomatis.

## Yang tidak boleh masuk repo

Repo ini **public**, dan file yang sudah di-push tetap terbaca di riwayat walaupun dihapus.

- Password, isi `config.php`, atau folder `server/`
- Backup (`.zip`, `.sql`) dan data pribadi mahasiswa

`.gitignore` sudah menahan jenis file yang umum, tapi tetap cek `git status` sebelum commit. Kalau ada password yang telanjur ter-push, **ganti password-nya**. Menghapus filenya tidak cukup.
