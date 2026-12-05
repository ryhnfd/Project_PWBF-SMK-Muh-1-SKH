from django.contrib import admin

from .models import (
    BeritaAgenda,
    Ekstrakurikuler,
    KompetensiKeahlian,
    PesanKontak,
    PimpinanGuru,
    ProfilSekolah,
)


@admin.register(ProfilSekolah)
class ProfilSekolahAdmin(admin.ModelAdmin):
    list_display = ("nama", "npsn", "akreditasi")


@admin.register(PimpinanGuru)
class PimpinanGuruAdmin(admin.ModelAdmin):
    list_display = ("nama", "jabatan", "bidang_studi")
    search_fields = ("nama", "jabatan")


@admin.register(KompetensiKeahlian)
class KompetensiKeahlianAdmin(admin.ModelAdmin):
    list_display = ("kode_jurusan", "nama_jurusan", "slug")
    prepopulated_fields = {"slug": ("nama_jurusan",)}


@admin.register(BeritaAgenda)
class BeritaAgendaAdmin(admin.ModelAdmin):
    list_display = ("judul", "kategori", "tanggal_publikasi")
    list_filter = ("kategori",)
    prepopulated_fields = {"slug": ("judul",)}


@admin.register(Ekstrakurikuler)
class EkstrakurikulerAdmin(admin.ModelAdmin):
    list_display = ("nama", "kategori")
    list_filter = ("kategori",)


@admin.register(PesanKontak)
class PesanKontakAdmin(admin.ModelAdmin):
    list_display = ("nama_pengirim", "subjek", "tanggal_kirim")
    readonly_fields = ("nama_pengirim", "email_atau_wa", "subjek", "pesan", "tanggal_kirim")
