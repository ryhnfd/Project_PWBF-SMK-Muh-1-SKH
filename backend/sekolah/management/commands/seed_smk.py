from datetime import datetime

from django.core.management.base import BaseCommand

from sekolah.models import BeritaAgenda, KompetensiKeahlian, ProfilSekolah


OLD_SEED_ADDRESS = (
    "Jl. Anggrek No. 2, Sukoharjo, Kec. Sukoharjo, "
    "Kabupaten Sukoharjo, Jawa Tengah"
)

PROFILE_DATA = {
    "nama": "SMK Muhammadiyah 1 Sukoharjo",
    "akreditasi": "A",
    "sejarah": (
        "SMK Muhammadiyah 1 Sukoharjo berdiri pada 1993 dengan izin operasional "
        "Dinas Pendidikan dan Kebudayaan Provinsi Jawa Tengah No. 946/103-1/1993 "
        "tanggal 7 November 1993. Situs resmi menyebut Kampus 1 sebagai lokasi "
        "utama kegiatan belajar, Kampus 2 untuk pembelajaran teknik kendaraan "
        "ringan, Kampus 3 direncanakan untuk gedung olahraga, dan Kampus 4 untuk "
        "pembelajaran teknik pemesinan, technopark, dan business center."
    ),
    "visi": "Terwujudnya Sekolah Unggul dan Berdaya Saing Berdasarkan Iman dan Taqwa.",
    "misi": "\n".join(
        [
            "1. Mengembangkan kemampuan peserta didik sesuai minat dan bakat.",
            "2. Menumbuhkan karakter melalui pembiasaan nilai-nilai Al-Islam dan Kemuhammadiyahan.",
            "3. Menguatkan pendidikan ketarunaan.",
            "4. Menerapkan budaya industri di lingkungan sekolah.",
            "5. Menerapkan pembelajaran active learning dan berbasis industri.",
            "6. Melaksanakan uji kompetensi melalui industri dan/atau lembaga sertifikasi profesi.",
            "7. Membangun sumber daya manusia yang mandiri, profesional, dan berdaya saing.",
            "8. Menerapkan sistem manajemen mutu dan pelayanan prima secara konsisten dan berkelanjutan.",
        ]
    ),
    "alamat": (
        "Jl. Anggrek No. 2, Denokan, Jetis, Kec. Sukoharjo, "
        "Kabupaten Sukoharjo, Jawa Tengah 57511"
    ),
    "telepon": "0271-593187",
    "sumber_data": "\n".join(
        [
            "Beranda resmi: https://smkmuh1-skh.sch.id/",
            "Sejarah singkat: https://smkmuh1-skh.sch.id/sejarah-singkat-smk-mutuharjo/",
            "Visi dan misi: https://smkmuh1-skh.sch.id/visi-misi-slogan-motto-smk-muhammadiyah-1-sukoharjo/",
            "Kontak resmi: https://smkmuh1-skh.sch.id/contact/",
        ]
    ),
}

PROGRAMS = [
    {
        "kode_jurusan": "TSM",
        "nama_jurusan": "Teknik Sepeda Motor",
        "slug": "tsm",
        "deskripsi": (
            "Situs sekolah menyebut pembelajaran dan praktik kerja di bengkel "
            "resmi layanan Yamaha."
        ),
        "prospek_kerja": (
            "Situs sekolah menyebut peluang bekerja atau studi lanjut di Yamaha "
            "Indonesia (YIM) maupun perusahaan lain."
        ),
        "fasilitas_lab": "",
    },
    {
        "kode_jurusan": "TJKT",
        "nama_jurusan": "Teknik Jaringan Komputer dan Telekomunikasi",
        "slug": "tjkt",
        "deskripsi": (
            "Bekerja sama dengan PT Mitra Akses Globalindo untuk memfasilitasi "
            "praktik, menurut informasi pada situs sekolah."
        ),
        "prospek_kerja": (
            "Bidang IT, operator, teknisi, pertambangan, manufaktur, serta studi lanjut."
        ),
        "fasilitas_lab": "",
    },
    {
        "kode_jurusan": "TP",
        "nama_jurusan": "Teknik Pemesinan",
        "slug": "teknik-pemesinan",
        "deskripsi": (
            "Pembelajaran menggunakan sistem Teaching Factory dengan satu siswa "
            "satu alat dan produksi sesuai permintaan mitra industri."
        ),
        "prospek_kerja": (
            "Situs sekolah menyebut adanya peluang perekrutan melalui mitra industri."
        ),
        "fasilitas_lab": "Teaching Factory dengan sistem satu siswa satu alat.",
    },
    {
        "kode_jurusan": "TKR",
        "nama_jurusan": "Teknik Kendaraan Ringan",
        "slug": "teknik-kendaraan-ringan",
        "deskripsi": "Pembelajaran disebut mengikuti budaya kerja PT Daihatsu.",
        "prospek_kerja": (
            "Bidang otomotif, pertambangan, perkebunan, manufaktur, serta studi lanjut."
        ),
        "fasilitas_lab": "",
    },
    {
        "kode_jurusan": "PPLG",
        "nama_jurusan": "Rekayasa Perangkat Lunak",
        "slug": "pplg",
        "deskripsi": (
            "Situs sekolah menyebut kerja sama dengan PT Git Solution (Amikom Jogja) "
            "serta pembelajaran pembuatan aplikasi Android."
        ),
        "prospek_kerja": (
            "Bidang digital, programmer, wirausaha, serta studi lanjut."
        ),
        "fasilitas_lab": "",
    },
    {
        "kode_jurusan": "TE",
        "nama_jurusan": "Teknik Elektronika",
        "slug": "teknik-elektronika",
        "deskripsi": "Program menyiapkan siswa untuk bidang teknik elektronika.",
        "prospek_kerja": (
            "Bidang otomasi, elektronika, pertambangan, manufaktur, serta studi lanjut."
        ),
        "fasilitas_lab": "",
    },
]

ARTICLES = [
    {
        "judul": "SMK Muhammadiyah 1 Sukoharjo Gelar Asesmen Sumatif Akhir Semester Gasal 2026",
        "slug": "smk-muhammadiyah-1-sukoharjo-gelar-asesmen-sumatif-akhir-semester-gasal-2026",
        "kategori": BeritaAgenda.Kategori.BERITA,
        "ringkasan": (
            "ASAS Gasal Tahun Pelajaran 2026/2027 untuk peserta didik kelas X "
            "dijadwalkan pada 30 November hingga 8 Desember 2026."
        ),
        "isi": (
            "Situs resmi sekolah memberitakan pelaksanaan Asesmen Sumatif Akhir "
            "Semester Gasal 2026/2027 bagi kelas X pada 30 November hingga "
            "8 Desember 2026."
        ),
        "tanggal_publikasi": datetime.fromisoformat("2026-12-03T04:04:05+07:00"),
        "sumber_data": (
            "https://smkmuh1-skh.sch.id/2026/12/"
            "smk-muhammadiyah-1-sukoharjo-gelar-asesmen-sumatif-akhir-semester-gasal-2026/"
        ),
    },
    {
        "judul": "SMK Muhammadiyah 1 Sukoharjo Gelar Upacara Peringatan Hari Guru Nasional 2026",
        "slug": "smk-muhammadiyah-1-sukoharjo-gelar-upacara-peringatan-hari-guru-nasional-2026",
        "kategori": BeritaAgenda.Kategori.BERITA,
        "ringkasan": (
            "Upacara Hari Guru Nasional pada 25 November 2026 diikuti guru dan "
            "siswa serta perwakilan sekolah Muhammadiyah di lingkungan PCM Sukoharjo."
        ),
        "isi": (
            "Artikel resmi melaporkan upacara Hari Guru Nasional di halaman sekolah "
            "pada 25 November 2026, dengan peserta dari sekolah dan lingkungan "
            "Muhammadiyah Sukoharjo."
        ),
        "tanggal_publikasi": datetime.fromisoformat("2026-11-26T01:36:06+07:00"),
        "sumber_data": (
            "https://smkmuh1-skh.sch.id/2026/11/"
            "smk-muhammadiyah-1-sukoharjo-gelar-upacara-peringatan-hari-guru-nasional-2026/"
        ),
    },
    {
        "judul": (
            "SMK Muhammadiyah se-Jawa Tengah Ikuti Diklat Transformasi Teaching "
            "Factory dan Kewirausahaan di SMK Muhammadiyah 1 Sukoharjo"
        ),
        "slug": (
            "smk-muhammadiyah-se-jawa-tengah-ikuti-diklat-transformasi-teaching-factory-"
            "dan-kewirausahaan-di-smk-muhammadiyah-1-sukoharjo"
        ),
        "kategori": BeritaAgenda.Kategori.BERITA,
        "ringkasan": (
            "Situs sekolah memuat kegiatan diklat Teaching Factory dan kewirausahaan "
            "regional Jawa Tengah yang dijadwalkan pada 21 November 2026 di sekolah."
        ),
        "isi": (
            "Kegiatan yang diberitakan mencakup diklat transformasi Teaching Factory "
            "dan kewirausahaan untuk SMK Muhammadiyah se-Jawa Tengah serta agenda "
            "benchmarking di SMK Muhammadiyah 1 Sukoharjo."
        ),
        "tanggal_publikasi": datetime.fromisoformat("2026-11-23T03:21:05+07:00"),
        "sumber_data": (
            "https://smkmuh1-skh.sch.id/2026/11/"
            "smk-muhammadiyah-se-jawa-tengah-ikuti-diklat-transformasi-teaching-factory-"
            "dan-kewirausahaan-di-smk-muhammadiyah-1-sukoharjo/"
        ),
    },
]


class Command(BaseCommand):
    help = "Mengisi profil, jurusan, dan berita dari data yang tersedia di situs resmi sekolah."

    def handle(self, *args, **options):
        profile, created = ProfilSekolah.objects.get_or_create(
            pk=1,
            defaults=PROFILE_DATA,
        )
        updated_fields = []
        if not created:
            for field, value in PROFILE_DATA.items():
                current_value = getattr(profile, field)
                is_old_seed_address = (
                    field == "alamat" and current_value == OLD_SEED_ADDRESS
                )
                if value and (not current_value or is_old_seed_address):
                    setattr(profile, field, value)
                    updated_fields.append(field)
            if updated_fields:
                profile.save(update_fields=updated_fields)

        created_programs = sum(
            KompetensiKeahlian.objects.get_or_create(
                slug=program["slug"],
                defaults=program,
            )[1]
            for program in PROGRAMS
        )
        created_articles = sum(
            BeritaAgenda.objects.get_or_create(
                slug=article["slug"],
                defaults=article,
            )[1]
            for article in ARTICLES
        )

        profile_status = "dibuat" if created else (
            "dilengkapi" if updated_fields else "dipertahankan"
        )
        self.stdout.write(
            self.style.SUCCESS(
                f"Profil {profile_status}; {created_programs} jurusan dan "
                f"{created_articles} berita baru ditambahkan."
            )
        )
        self.stdout.write(
            "Data yang sudah ada tidak ditimpa. Periksa kembali alamat, kontak, "
            "dan konten resmi sebelum dipublikasikan."
        )
