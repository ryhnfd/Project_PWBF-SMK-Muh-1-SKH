from django.db import models


class ProfilSekolah(models.Model):
    nama = models.CharField(max_length=200)
    npsn = models.CharField(max_length=20, blank=True)
    akreditasi = models.CharField(max_length=20, blank=True)
    sejarah = models.TextField(blank=True)
    visi = models.TextField(blank=True)
    misi = models.TextField(blank=True)
    tujuan = models.TextField(blank=True)
    slogan = models.CharField(max_length=250, blank=True)
    motto = models.CharField(max_length=150, blank=True)
    fasilitas = models.TextField(blank=True)
    alamat = models.TextField(blank=True)
    telepon = models.CharField(max_length=50, blank=True)
    telepon_call_center = models.CharField(max_length=50, blank=True)
    telepon_ppdb = models.CharField(max_length=50, blank=True)
    telepon_humas = models.CharField(max_length=50, blank=True)
    email = models.EmailField(blank=True)
    link_maps = models.URLField(blank=True)
    sumber_data = models.TextField(blank=True)

    class Meta:
        verbose_name = "Profil sekolah"
        verbose_name_plural = "Profil sekolah"

    def __str__(self):
        return self.nama


class PimpinanGuru(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=120)
    bidang_studi = models.CharField(max_length=150, blank=True)
    foto_url = models.URLField(blank=True)

    class Meta:
        verbose_name = "Pimpinan/guru"
        verbose_name_plural = "Pimpinan/guru"
        ordering = ["jabatan", "nama"]

    def __str__(self):
        return f"{self.nama} — {self.jabatan}"


class KompetensiKeahlian(models.Model):
    kode_jurusan = models.CharField(max_length=30, unique=True)
    nama_jurusan = models.CharField(max_length=150)
    slug = models.SlugField(max_length=170, unique=True)
    deskripsi = models.TextField(blank=True)
    prospek_kerja = models.TextField(blank=True)
    fasilitas_lab = models.TextField(blank=True)

    class Meta:
        verbose_name = "Kompetensi keahlian"
        verbose_name_plural = "Kompetensi keahlian"
        ordering = ["nama_jurusan"]

    def __str__(self):
        return self.nama_jurusan


class BeritaAgenda(models.Model):
    class Kategori(models.TextChoices):
        BERITA = "berita", "Berita"
        PRESTASI = "prestasi", "Prestasi"
        PENGUMUMAN = "pengumuman", "Pengumuman"

    judul = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True)
    kategori = models.CharField(max_length=20, choices=Kategori.choices)
    ringkasan = models.TextField(blank=True)
    isi = models.TextField(blank=True)
    tanggal_publikasi = models.DateTimeField()
    sumber_data = models.TextField(blank=True)

    class Meta:
        verbose_name = "Berita/agenda"
        verbose_name_plural = "Berita/agenda"
        ordering = ["-tanggal_publikasi"]

    def __str__(self):
        return self.judul


class Ekstrakurikuler(models.Model):
    class Kategori(models.TextChoices):
        ORTOM = "ortom", "Ortom"
        OLAHRAGA = "olahraga", "Olahraga"
        SENI = "seni", "Seni"
        KEJURUAN = "kejuruan", "Kejuruan"

    nama = models.CharField(max_length=150)
    kategori = models.CharField(max_length=20, choices=Kategori.choices)
    deskripsi = models.TextField(blank=True)

    class Meta:
        verbose_name = "Ekstrakurikuler"
        verbose_name_plural = "Ekstrakurikuler"
        ordering = ["nama"]

    def __str__(self):
        return self.nama


class PesanKontak(models.Model):
    nama_pengirim = models.CharField(max_length=150)
    email_atau_wa = models.CharField(max_length=150)
    subjek = models.CharField(max_length=200)
    pesan = models.TextField()
    tanggal_kirim = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Pesan kontak"
        verbose_name_plural = "Pesan kontak"
        ordering = ["-tanggal_kirim"]

    def __str__(self):
        return f"{self.nama_pengirim}: {self.subjek}"
