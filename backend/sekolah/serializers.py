from rest_framework import serializers

from .models import (
    BeritaAgenda,
    Ekstrakurikuler,
    KompetensiKeahlian,
    PesanKontak,
    PimpinanGuru,
    ProfilSekolah,
)


class ProfilSekolahSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProfilSekolah
        fields = "__all__"


class PimpinanGuruSerializer(serializers.ModelSerializer):
    class Meta:
        model = PimpinanGuru
        fields = "__all__"


class KompetensiKeahlianSerializer(serializers.ModelSerializer):
    class Meta:
        model = KompetensiKeahlian
        fields = "__all__"


class BeritaAgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = BeritaAgenda
        fields = "__all__"


class EkstrakurikulerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ekstrakurikuler
        fields = "__all__"


class PesanKontakSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanKontak
        fields = ["id", "nama_pengirim", "email_atau_wa", "subjek", "pesan", "tanggal_kirim"]
        read_only_fields = ["id", "tanggal_kirim"]
