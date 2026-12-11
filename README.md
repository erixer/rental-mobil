# RentalMobil — Project Rental Mobil (baru, dari nol)

Project belajar React + Next.js untuk Ahmad. Data masih dummy lokal
(`lib/data/cars.ts`), belum ada database/Supabase.

## Cara menjalankan

```bash
cd ~/workspace/rental-mobil/app
npm install
npm run dev
```

Buka http://localhost:3000

Build produksi:

```bash
npm run build
npm start
```

## Struktur folder

```
app/
  page.tsx              Landing page: hero, pencarian tanggal, katalog mobil
  cars/[id]/page.tsx    Halaman detail mobil (server, generateStaticParams)
  cars/[id]/CarDetail.tsx  Galeri foto, spesifikasi, lepas kunci/dengan driver, hitung total
  dashboard/page.tsx    Statistik + tabel status armada + navigasi manajemen
  dashboard/cars/       Manajemen mobil (placeholder)
  dashboard/drivers/    Manajemen driver (placeholder)
  dashboard/rentals/    Manajemen rental (placeholder)
  dashboard/reports/    Laporan (placeholder)
components/
  Navbar.tsx  CarCard.tsx  StatCard.tsx
lib/data/cars.ts        Tipe + data dummy: 6 mobil, 3 driver, 3 rental
```

## Halaman yang sudah jadi

- `/` — landing page modern: hero, form tanggal, grid 6 kartu mobil
- `/cars/[id]` — detail mobil: galeri 3 foto, spesifikasi, jarak tempuh,
  toggle lepas kunci/dengan driver (harga berubah), hitung total per tanggal
- `/dashboard` — 4 kartu statistik, tabel status armada
- `/dashboard/cars`, `/dashboard/drivers`, `/dashboard/rentals`,
  `/dashboard/reports` — placeholder, siap diisi

## Yang sengaja dibiarkan kosong (untuk Ahmad)

1. **Filter katalog** (`app/page.tsx`): form tanggal belum menyaring mobil.
   Latihan pertama: tambah state filter (tipe/transmisi/hanya tersedia)
   dan tampilkan hasil filter dengan `.filter()` + `.map()`.
2. **Form tambah mobil** (`app/dashboard/cars/page.tsx`): buat form dengan
   `useState` (nama, harga/hari, status), lalu tampilkan mobil baru di tabel.
3. **Form data penyewa** (`app/cars/[id]/CarDetail.tsx`): tombol "Sewa
   sekarang" belum membuka form; buat form nama + nomor HP + konfirmasi.
4. **Manajemen driver/rental/laporan**: isi halaman placeholder satu per satu.

## Aturan belajar

- AI jadi tutor, bukan penulis code: Ahmad mengetik code-nya sendiri.
- Setelah selesai satu fitur, hapus dan tulis ulang bagian pentingnya dari
  ingatan, lalu jelaskan tiap fungsi dengan suara keras.

## Catatan

- Foto memakai placeholder Unsplash (butuh internet saat pertama load).
- Jangan hubungkan ke Supabase rentcar lama sebelum RLS-nya diperbaiki
  (peringatan Supabase 8 Des 2026: tabel publik tanpa RLS).
