# Panduan Deployment

Panduan ini menggunakan **Neon (PostgreSQL) + Render (Django REST Framework) +
Vercel (Vite/React)**. Blueprint Render ada di `render.yaml`; konfigurasi SPA
Vercel ada di `frontend/vercel.json`.

> Domain utama yang dituju adalah `https://www.smkmuh1skh.my.id`; tambahkan
> `smkmuh1skh.my.id` juga di Vercel dan arahkan ke domain `www`. DNS kedua
> domain saat ini belum resolve, jadi panduan dan konfigurasi ini belum
> membuktikan bahwa situs sudah ter-deploy secara publik.

## 0. Siapkan repository

1. Pastikan kode dan migrasi Django sudah tersimpan di Git, termasuk
   `backend/sekolah/migrations/0001_initial.py`. File
   `backend/.python-version` memilih Python 3.13 yang sudah dipakai untuk
   validasi proyek ini.
2. Pastikan file `.env` lokal dan kredensial database tidak masuk ke Git.
   Jangan menaruh URL Neon atau `DJANGO_SECRET_KEY` di file konfigurasi yang
   di-commit.
3. Hubungkan repository monorepo ini ke GitHub/GitLab agar Render dan Vercel
   dapat melakukan deploy saat ada perubahan.

## 1. Buat PostgreSQL di Neon

1. Masuk ke [Neon Console](https://console.neon.tech/) dan buat project
   PostgreSQL. Pilih region **Singapore** (`aws-ap-southeast-1`) agar dekat
   dengan Render Singapore.
2. Buat atau pilih database, role, dan branch produksi. Catat branch yang
   dipakai.
3. Dari tombol **Connect**, salin dua connection string untuk database,
   role, dan branch yang sama:
   - **Pooled** (hostname Neon mengandung `-pooler`) untuk runtime Django.
   - **Direct** (pooling dimatikan) khusus migration dan seed.
4. Simpan kedua URI sebagai rahasia. Jangan mengubah karakter atau menghapus
   parameter SSL yang diberikan Neon.

Neon mewajibkan koneksi TLS. Aplikasi menggunakan pooled URL untuk request
normal, dengan pemeriksaan koneksi dan server-side cursor dinonaktifkan untuk
kecocokan dengan transaction pooler. Script build menggunakan direct URL untuk
migration, sesuai panduan Django Neon.

## 2. Deploy backend ke Render

### Deploy melalui Blueprint

1. Buka [Render Dashboard](https://dashboard.render.com/), pilih **New →
   Blueprint**, lalu sambungkan repository monorepo.
2. Pilih branch repository yang akan menjadi production dan gunakan file
   `render.yaml` di root repository.
3. Saat Render meminta nilai rahasia, isi:
   - `DATABASE_URL`: pooled Neon connection string.
   - `DATABASE_DIRECT_URL`: direct Neon connection string.
4. Tinjau Blueprint dan deploy. Konfigurasinya sudah menetapkan:
   - Root directory `backend/`.
   - `bash build.sh` sebagai build command.
   - Gunicorn sebagai server WSGI, bukan Django `runserver`.
   - Health check di `/api/`.
5. Pada build pertama dan setiap deploy, `backend/build.sh` akan memasang
   dependency, menjalankan `collectstatic`, lalu menggunakan direct URL untuk:

   ```bash
   python manage.py migrate --noinput
   python manage.py seed_smk
   ```

   `seed_smk` aman dijalankan ulang dan tidak menimpa profil yang sudah ada.
   Seed memasukkan profil, enam kompetensi, dan tiga berita yang dikutip dari
   website resmi. NPSN, email, pimpinan terkini, dan ekstrakurikuler yang tidak
   terkonfirmasi dibiarkan kosong; verifikasi dan lengkapi melalui Django admin.
6. Tunggu deploy berstatus **Live**. URL backend dari konfigurasi adalah
   `https://smkmuh1skh-api.onrender.com`. Pastikan
   `https://smkmuh1skh-api.onrender.com/api/profil/` mengembalikan JSON.

### Environment variables backend

`render.yaml` membuat sebagian konfigurasi non-rahasia dan meminta connection
string dari dashboard. Periksa **Render → service → Environment**:

| Variable | Nilai |
| --- | --- |
| `DJANGO_SECRET_KEY` | Dibuat acak oleh Render Blueprint. Jangan gunakan key lokal. |
| `DJANGO_DEBUG` | `False` |
| `DJANGO_ALLOWED_HOSTS` | `smkmuh1skh-api.onrender.com`; settings juga menerima `RENDER_EXTERNAL_HOSTNAME` dari Render. |
| `DATABASE_URL` | Pooled Neon connection string, termasuk parameter TLS. |
| `DATABASE_DIRECT_URL` | Direct Neon connection string untuk migration/seed saat build. |
| `CORS_ALLOWED_ORIGINS` | `https://www.smkmuh1skh.my.id,https://smkmuh1skh.my.id` (tanpa trailing slash). |
| `CSRF_TRUSTED_ORIGINS` | Origin HTTPS API dan kedua domain frontend. Blueprint memberi nilai awal. |
| `PORT` | Disediakan Render; jangan buat nilai manual kecuali ada kebutuhan khusus. |

Jika nama service/domain `.onrender.com` berubah, perbarui `DJANGO_ALLOWED_HOSTS`
dan origin backend `CSRF_TRUSTED_ORIGINS` yang sesuai, lalu deploy ulang.

### Jalankan perintah produksi secara manual

Build Blueprint normalnya sudah menjalankan migrate dan seed. Jika perlu
menjalankannya ulang, buka **Render → service → Shell**. Dari direktori yang
berisi `manage.py`, jalankan:

```bash
DATABASE_URL="$DATABASE_DIRECT_URL" python manage.py migrate --noinput
DATABASE_URL="$DATABASE_DIRECT_URL" python manage.py seed_smk
```

Untuk membuat akun admin pertama:

```bash
DATABASE_URL="$DATABASE_DIRECT_URL" python manage.py createsuperuser
```

Jangan jalankan migration bersamaan dari beberapa deploy. Buat migration baru
dan deploy secara berurutan; untuk perubahan skema yang tidak kompatibel,
rencanakan perpindahan data dan deploy beberapa tahap.

## 3. Deploy frontend ke Vercel

1. Buka [Vercel Dashboard](https://vercel.com/dashboard), pilih **Add New →
   Project**, lalu import repository yang sama.
2. Atur **Root Directory** menjadi `frontend`. Framework harus terdeteksi
   sebagai Vite; build command `npm run build` dan output directory `dist`.
   `frontend/vercel.json` menjaga rute SPA seperti `/jurusan/slug` dan
   `/berita/slug` tetap terbuka saat halaman dimuat langsung.
3. Pada **Project → Settings → Environment Variables**, tambahkan:

   | Variable | Nilai |
   | --- | --- |
   | `VITE_API_URL` | `https://smkmuh1skh-api.onrender.com/api` |

   Terapkan ke **Production**. Nilai ini bukan rahasia; Vite menyertakannya
   dalam bundle browser. Jangan masukkan password atau secret backend ke
   variable berawalan `VITE_`.
4. Deploy. Setiap perubahan environment variable Vite memerlukan deployment
   baru agar nilai masuk ke bundle.
5. Uji situs Vercel sementara dan pastikan halaman memuat konten API. Bila
   memakai Preview Deployments, tambahkan origin preview yang diperlukan ke
   `CORS_ALLOWED_ORIGINS`; jangan memakai wildcard origins.

## 4. Sambungkan domain dan aktifkan HTTPS

1. Di Vercel, buka project frontend → **Settings → Domains**, lalu tambahkan
   `www.smkmuh1skh.my.id` dan `smkmuh1skh.my.id`. Jadikan alamat `www` sebagai
   domain utama dan atur apex agar redirect ke `www`.
2. Vercel akan menampilkan DNS record yang dibutuhkan untuk masing-masing
   domain. Pada panel DNS registrar, buat record yang nilainya persis seperti
   rekomendasi Vercel. Untuk domain apex, Vercel biasanya meminta record `A`
   dengan nama `@`; gunakan nilai yang ditampilkan dashboard, bukan nilai
   tebakan dari panduan lain.
3. Hapus hanya record `A`/`AAAA` lama yang bertentangan dengan instruksi Vercel.
   Jangan menghapus `MX`, `TXT`, atau mengganti nameserver tanpa menyalin record
   email dan verifikasi yang sudah ada.
4. Tunggu DNS terpropagasi, lalu pastikan kedua domain berstatus **Valid** di
   Vercel dan sertifikat TLS/SSL aktif. Uji
   `https://www.smkmuh1skh.my.id` dan pastikan apex redirect ke sana.
5. Pastikan `CORS_ALLOWED_ORIGINS` di Render berisi kedua origin frontend,
   dengan protokol `https://` dan tanpa trailing slash. Simpan perubahan dan
   deploy backend lagi.

## 5. Pemeriksaan akhir

Jalankan atau buka URL berikut setelah deployment:

```text
https://smkmuh1skh-api.onrender.com/api/
https://smkmuh1skh-api.onrender.com/api/profil/
https://smkmuh1skh-api.onrender.com/api/jurusan/
https://smkmuh1skh-api.onrender.com/api/berita/
https://www.smkmuh1skh.my.id/
```

Lalu coba kirim formulir Kontak dan buka langsung halaman detail jurusan/berita.
Jika browser melaporkan CORS, samakan origin di `CORS_ALLOWED_ORIGINS` dengan
origin persis pada address bar. Jika database gagal tersambung, periksa apakah
`DATABASE_URL` memakai string pooled, `DATABASE_DIRECT_URL` string direct, dan
kedua URL menunjuk branch/database Neon yang sama.

## Referensi resmi

- [Neon: Django](https://neon.com/docs/guides/django)
- [Neon: Connect from any application](https://neon.com/docs/connect/connect-from-any-app)
- [Render: Deploy Django](https://render.com/docs/deploy-django)
- [Render: Blueprint specification](https://render.com/docs/blueprint-spec)
- [Render: Environment variables and secrets](https://render.com/docs/configure-environment-variables)
- [Vercel: Vite](https://vercel.com/docs/frameworks/frontend/vite)
- [Vercel: Environment variables](https://vercel.com/docs/environment-variables)
- [Vercel: Add and configure a custom domain](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
- [Django: Deployment checklist](https://docs.djangoproject.com/en/5.2/howto/deployment/checklist/)
