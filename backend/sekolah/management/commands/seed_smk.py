from datetime import datetime

from django.core.management.base import BaseCommand

from sekolah.models import (
    BeritaAgenda,
    KompetensiKeahlian,
    PimpinanGuru,
    ProfilSekolah,
)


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
        "tanggal 7 November 1993. Sekolah memiliki empat kampus: Kampus 1 sebagai "
        "lokasi utama pembelajaran; Kampus 2 untuk pembelajaran teknik kendaraan "
        "ringan; Kampus 3 direncanakan untuk gedung olahraga; dan Kampus 4 untuk "
        "pembelajaran teknik pemesinan, technopark, serta business center. "
        "Informasi luas kampus yang dicantumkan situs resmi: Kampus 1 seluas "
        "3.800 m², Kampus 2 seluas 834 m², Kampus 3 seluas 780 m², dan Kampus 4 "
        "seluas 3.550 m²."
    ),
    "visi": "Terwujudnya Sekolah Unggul Dan Berdaya Saing Berdasarkan Iman dan Taqwa.",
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
    "tujuan": "\n".join(
        [
            "1. Mewujudkan SMK Muhammadiyah 1 Sukoharjo sebagai pusat keunggulan.",
            "2. Menghasilkan lulusan yang berkarakter dan percaya diri.",
            "3. Menghasilkan lulusan yang mampu berwirausaha serta siap bekerja atau melanjutkan pendidikan.",
            "4. Menghasilkan lulusan yang andal dan mampu bersaing di era global.",
            "5. Mewujudkan perilaku warga sekolah yang sesuai budaya industri dan nilai islami.",
            "6. Menghasilkan lulusan yang bisa membaca Al-Qur'an.",
            "7. Mewujudkan kepuasan pelanggan.",
        ]
    ),
    "slogan": "Unggul dalam ilmu, Santun dalam Perilaku, Istiqomah dalam Beribadah",
    "motto": "Disiplin, Cerdas, Sukses",
    "fasilitas": "\n".join(
        [
            "Wi-Fi tersedia di setiap kelas.",
            "120 titik CCTV.",
            "Laboratorium komputer dengan fasilitas lengkap.",
            "Bengkel praktik dengan perlengkapan lengkap.",
        ]
    ),
    "alamat": (
        "Jl. Anggrek No. 2, Denokan, Jetis, Kec. Sukoharjo, "
        "Kabupaten Sukoharjo, Jawa Tengah 57511"
    ),
    "telepon": "0271-593187",
    "telepon_call_center": "085188244650",
    "telepon_ppdb": "0856-4750-2098",
    "telepon_humas": "0851-7156-4293",
    "email": "info@smkmuh1-skh.sch.id",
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
    {
        "judul": "SMK Muhammadiyah 1 Sukoharjo Menggelar Upacara Peringatan Hari Sumpah Pemuda",
        "slug": "smk-muhammadiyah-1-sukoharjo-menggelar-upacara-peringatan-hari-sumpah-pemuda",
        "kategori": BeritaAgenda.Kategori.BERITA,
        "ringkasan": (
            "Upacara 28 Oktober 2026 diikuti siswa kelas XI dan dirangkai dengan "
            "apresiasi bagi siswa berprestasi."
        ),
        "isi": (
            "Situs resmi melaporkan upacara Hari Sumpah Pemuda di halaman sekolah "
            "pada 28 Oktober 2026. Kegiatan tersebut juga menjadi momen apresiasi "
            "untuk prestasi siswa di bidang akademik dan nonakademik."
        ),
        "tanggal_publikasi": datetime.fromisoformat("2026-10-29T00:00:00+07:00"),
        "sumber_data": "https://smkmuh1-skh.sch.id/2026/10/2066/",
    },
    {
        "judul": (
            "SMK Muhammadiyah 1 Sukoharjo Gelar Simulasi TKA, Persiapkan Siswa "
            "Kelas XII Hadapi Tes Kemampuan Akademik"
        ),
        "slug": (
            "smk-muhammadiyah-1-sukoharjo-gelar-simulasi-tka-persiapkan-siswa-"
            "kelas-xii-hadapi-tes-kemampuan-akademik"
        ),
        "kategori": BeritaAgenda.Kategori.BERITA,
        "ringkasan": (
            "Siswa kelas XII mengikuti simulasi Tes Kemampuan Akademik di "
            "laboratorium komputer pada 5–8 Oktober 2026."
        ),
        "isi": (
            "Menurut situs resmi, simulasi TKA berlangsung selama empat hari "
            "di laboratorium komputer sekolah untuk membantu siswa kelas XII "
            "mengenali mekanisme tes dan mempersiapkan diri."
        ),
        "tanggal_publikasi": datetime.fromisoformat("2026-10-08T00:00:00+07:00"),
        "sumber_data": (
            "https://smkmuh1-skh.sch.id/2026/10/"
            "smk-muhammadiyah-1-sukoharjo-gelar-simulasi-tka-persiapkan-siswa-"
            "kelas-xii-hadapi-tes-kemampuan-akademik/"
        ),
    },
    {
        "judul": (
            "Pengukuhan Komite Sekolah SMK Muhammadiyah 1 Sukoharjo Masa Bakti "
            "2026–2029"
        ),
        "slug": (
            "pengukuhan-komite-sekolah-smk-muhammadiyah-1-sukoharjo-masa-bakti-"
            "2026-2029"
        ),
        "kategori": BeritaAgenda.Kategori.BERITA,
        "ringkasan": (
            "Pengurus Komite Sekolah masa bakti 2026–2029 dikukuhkan di aula "
            "sekolah pada 6 Oktober 2026."
        ),
        "isi": (
            "Situs resmi memberitakan pengukuhan Komite Sekolah pada 6 Oktober "
            "2026 sebagai upaya memperkuat kerja sama sekolah dengan komite dan "
            "pemangku kepentingan pendidikan Muhammadiyah."
        ),
        "tanggal_publikasi": datetime.fromisoformat("2026-10-08T00:00:00+07:00"),
        "sumber_data": (
            "https://smkmuh1-skh.sch.id/2026/10/"
            "pengukuhan-komite-sekolah-smk-muhammadiyah-1-sukoharjo-masa-bakti-"
            "2026-2029/"
        ),
    },
    {
        "judul": (
            "Kemah Bakti Hizbul Wathan SMK Muhammadiyah 1 Sukoharjo Latih "
            "Kemandirian dan Tumbuhkan Kepedulian Murid"
        ),
        "slug": (
            "kemah-bakti-hizbul-wathan-smk-muhammadiyah-1-sukoharjo-latih-"
            "kemandirian-dan-tumbuhkan-kepedulian-murid"
        ),
        "kategori": BeritaAgenda.Kategori.BERITA,
        "ringkasan": (
            "Kegiatan kemah Hizbul Wathan selama tiga hari mengangkat "
            "kemandirian dan kepedulian murid."
        ),
        "isi": (
            "Situs sekolah memuat kegiatan Kemah Bakti Hizbul Wathan yang "
            "berlangsung selama tiga hari pada Juni 2026 dengan fokus "
            "pembentukan kemandirian dan kepedulian murid."
        ),
        "tanggal_publikasi": datetime.fromisoformat("2026-06-15T00:00:00+07:00"),
        "sumber_data": (
            "https://smkmuh1-skh.sch.id/2026/06/"
            "kemah-bakti-hizbul-wathan-smk-muhammadiyah-1-sukoharjo-latih-"
            "kemandirian-dan-tumbuhkan-kepedulian-murid/"
        ),
    },
    {
        "judul": (
            "Jalan Sehat Semarakkan Milad ke-33 SMK Muhammadiyah 1 Sukoharjo, "
            "Wujud Kebersamaan dan Pengabdian untuk Negeri"
        ),
        "slug": (
            "jalan-sehat-semarakkan-milad-ke-33-smk-muhammadiyah-1-sukoharjo-"
            "wujud-kebersamaan-dan-pengabdian-untuk-negeri"
        ),
        "kategori": BeritaAgenda.Kategori.BERITA,
        "ringkasan": (
            "Jalan sehat dan kegiatan kebersamaan digelar dalam rangka Milad "
            "ke-33 sekolah."
        ),
        "isi": (
            "Dalam berita yang dipublikasikan Juni 2026, sekolah mengadakan "
            "jalan sehat dan kegiatan bersama untuk memperingati Milad ke-33."
        ),
        "tanggal_publikasi": datetime.fromisoformat("2026-06-15T00:00:00+07:00"),
        "sumber_data": (
            "https://smkmuh1-skh.sch.id/2026/06/"
            "jalan-sehat-semarakkan-milad-ke-33-smk-muhammadiyah-1-sukoharjo-"
            "wujud-kebersamaan-dan-pengabdian-untuk-negeri/"
        ),
    },
    {
        "judul": (
            "SMK Muhammadiyah 1 Sukoharjo Salurkan Hewan Kurban Iduladha 1447 H "
            "ke Sejumlah Sekolah dan Lembaga Sosial"
        ),
        "slug": (
            "smk-muhammadiyah-1-sukoharjo-salurkan-hewan-kurban-iduladha-1447-h-"
            "ke-sejumlah-sekolah-dan-lembaga-sosial"
        ),
        "kategori": BeritaAgenda.Kategori.BERITA,
        "ringkasan": (
            "Sekolah menyalurkan hewan kurban Iduladha 1447 H kepada sejumlah "
            "sekolah dan lembaga sosial."
        ),
        "isi": (
            "Situs resmi memberitakan penyaluran hewan kurban dalam rangka "
            "Iduladha 1447 H kepada sejumlah sekolah dan lembaga sosial pada "
            "Mei 2026."
        ),
        "tanggal_publikasi": datetime.fromisoformat("2026-06-05T00:00:00+07:00"),
        "sumber_data": (
            "https://smkmuh1-skh.sch.id/2026/06/"
            "smk-muhammadiyah-1-sukoharjo-salurkan-hewan-kurban-iduladha-1447-h-"
            "ke-sejumlah-sekolah-dan-lembaga-sosial/"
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
        _, created_principal = PimpinanGuru.objects.get_or_create(
            nama="Ahmad Sigit Riswanto, M.Pd.",
            jabatan="Kepala Sekolah",
        )

        profile_status = "dibuat" if created else (
            "dilengkapi" if updated_fields else "dipertahankan"
        )
        self.stdout.write(
            self.style.SUCCESS(
                f"Profil {profile_status}; {created_programs} jurusan dan "
                f"{created_articles} berita baru ditambahkan; "
                f"{'pimpinan baru ditambahkan' if created_principal else 'data pimpinan dipertahankan'}."
            )
        )
        self.stdout.write(
            "Data yang sudah ada tidak ditimpa. Periksa kembali alamat, kontak, "
            "dan konten resmi sebelum dipublikasikan."
        )
