from django.core.management import call_command
from django.test import TestCase
from rest_framework.test import APIClient

from .models import (
    BeritaAgenda,
    KompetensiKeahlian,
    PesanKontak,
    PimpinanGuru,
    ProfilSekolah,
)


class SeedSmkCommandTests(TestCase):
    def test_seed_creates_verified_profile_programs_and_news(self):
        call_command("seed_smk")

        profile = ProfilSekolah.objects.get(pk=1)
        self.assertEqual(profile.nama, "SMK Muhammadiyah 1 Sukoharjo")
        self.assertEqual(
            profile.alamat,
            "Jl. Anggrek No. 2, Denokan, Jetis, Kec. Sukoharjo, "
            "Kabupaten Sukoharjo, Jawa Tengah 57511",
        )
        self.assertEqual(profile.akreditasi, "A")
        self.assertIn("berdiri pada 1993", profile.sejarah)
        self.assertIn("Berdasarkan Iman dan Taqwa", profile.visi)
        self.assertEqual(profile.misi.count("\n") + 1, 8)
        self.assertEqual(profile.tujuan.count("\n") + 1, 7)
        self.assertIn("Istiqomah dalam Beribadah", profile.slogan)
        self.assertEqual(profile.motto, "Disiplin, Cerdas, Sukses")
        self.assertIn("120 titik CCTV", profile.fasilitas)
        self.assertEqual(profile.telepon, "0271-593187")
        self.assertEqual(profile.telepon_call_center, "085188244650")
        self.assertEqual(profile.telepon_ppdb, "0856-4750-2098")
        self.assertEqual(profile.telepon_humas, "0851-7156-4293")
        self.assertEqual(profile.email, "info@smkmuh1-skh.sch.id")
        self.assertIn("smkmuh1-skh.sch.id", profile.sumber_data)
        self.assertEqual(profile.npsn, "")
        self.assertEqual(KompetensiKeahlian.objects.count(), 6)
        self.assertEqual(BeritaAgenda.objects.count(), 9)
        self.assertTrue(
            PimpinanGuru.objects.filter(
                nama="Ahmad Sigit Riswanto, M.Pd.",
                jabatan="Kepala Sekolah",
            ).exists()
        )
        self.assertTrue(
            all(BeritaAgenda.objects.values_list("sumber_data", flat=True))
        )

    def test_seed_does_not_overwrite_existing_profile(self):
        ProfilSekolah.objects.create(pk=1, nama="Profil hasil verifikasi")

        call_command("seed_smk")

        self.assertEqual(
            ProfilSekolah.objects.get(pk=1).nama,
            "Profil hasil verifikasi",
        )

    def test_seed_is_idempotent_and_preserves_curated_program_content(self):
        call_command("seed_smk")
        program = KompetensiKeahlian.objects.get(slug="tsm")
        program.deskripsi = "Deskripsi hasil verifikasi pengelola."
        program.save(update_fields=["deskripsi"])

        call_command("seed_smk")

        self.assertEqual(KompetensiKeahlian.objects.count(), 6)
        self.assertEqual(BeritaAgenda.objects.count(), 9)
        self.assertEqual(PimpinanGuru.objects.count(), 1)
        self.assertEqual(
            KompetensiKeahlian.objects.get(slug="tsm").deskripsi,
            "Deskripsi hasil verifikasi pengelola.",
        )


class PublicApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_api_root_redirects_to_endpoint_index(self):
        response = self.client.get("/")

        self.assertRedirects(response, "/api/", fetch_redirect_response=False)

    def test_public_profile_is_read_only(self):
        ProfilSekolah.objects.create(nama="SMK Muhammadiyah 1 Sukoharjo")

        response = self.client.get("/api/profil/")
        post_response = self.client.post(
            "/api/profil/",
            {"nama": "Profil baru"},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data[0]["nama"], "SMK Muhammadiyah 1 Sukoharjo")
        self.assertEqual(post_response.status_code, 405)

    def test_contact_endpoint_accepts_a_message(self):
        response = self.client.post(
            "/api/kontak/",
            {
                "nama_pengirim": "Pengunjung",
                "email_atau_wa": "pengunjung@example.test",
                "subjek": "Informasi",
                "pesan": "Mohon informasi pendaftaran.",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(PesanKontak.objects.count(), 1)
        self.assertIn("tanggal_kirim", response.data)

    def test_frontend_endpoint_aliases_are_available(self):
        self.assertEqual(self.client.get("/api/jurusan/").status_code, 200)
        self.assertEqual(self.client.get("/api/berita/").status_code, 200)
        self.assertEqual(self.client.get("/api/kompetensi-keahlian/").status_code, 200)
        self.assertEqual(self.client.get("/api/berita-agenda/").status_code, 200)
        self.assertEqual(self.client.options("/api/pesan-kontak/").status_code, 200)
