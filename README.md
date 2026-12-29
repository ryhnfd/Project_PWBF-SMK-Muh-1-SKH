# Project_PWBF-SMK-Muh-1-SKH

Repo tugas PWBF dengan objek SMK Muhammadiyah 1 Sukoharjo.

## Website SMK Muhammadiyah 1 Sukoharjo

Monorepo untuk backend Django REST Framework dan frontend Vite + React + Tailwind CSS.

## Backend

1. Masuk ke `backend/` dan buat virtual environment Python.
2. Install dependency: `pip install -r requirements.txt`.
3. Salin `.env.example` menjadi `.env`, lalu atur `DJANGO_SECRET_KEY` dan konfigurasi sesuai lingkungan.
4. Jalankan migrasi dan isi profil awal:

   ```powershell
   python manage.py migrate
   python manage.py seed_smk
   python manage.py runserver
   ```

API berada di `http://127.0.0.1:8000/api/`. Buat superuser dengan `python manage.py createsuperuser` untuk mengisi dan mengelola konten lewat `/admin/`.

Tanpa `DATABASE_URL`, backend menggunakan SQLite. Untuk PostgreSQL, isi `DATABASE_URL` dengan URL koneksi provider. Atur `CORS_ALLOWED_ORIGINS` ke origin frontend yang tepat sebelum deploy.

`seed_smk` mengisi data profil, enam kompetensi keahlian, dan sembilan ringkasan
berita dari website resmi sekolah. Profil awal juga mencakup visi, misi, tujuan,
slogan, motto, fasilitas, dan nomor kontak yang dipublikasikan. Data yang tidak
ditemukan atau belum terkonfirmasi (misalnya NPSN, alamat email, pimpinan
terkini, dan daftar ekstrakurikuler) dibiarkan kosong. Periksa kembali
informasinya dan lanjutkan pengelolaan melalui `/admin/`.

## Frontend (Vite + React)

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

`VITE_API_URL` mengatur base URL API (default lokal: `http://127.0.0.1:8000/api`).
Frontend menyediakan halaman beranda, profil, daftar/detail jurusan, daftar/detail
berita, dan kontak. Pastikan API menyediakan endpoint `/profil/`, `/pimpinan/`,
`/jurusan/`, `/berita/`, `/ekstrakurikuler/`, dan `/kontak/`; atur CORS backend
untuk origin Vite lokal (`http://localhost:5173`). Konten profil dan sumber data
yang tidak tersedia dari API ditandai sebagai belum tersedia, bukan diisi dengan
informasi yang belum diverifikasi.

Panduan deployment Neon + Render + Vercel, termasuk custom domain dan HTTPS,
tersedia di [DEPLOYMENT.md](./DEPLOYMENT.md).
