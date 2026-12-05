from rest_framework.routers import DefaultRouter
from django.urls import include, path

from .views import (
    BeritaAgendaViewSet,
    EkstrakurikulerViewSet,
    KompetensiKeahlianViewSet,
    PesanKontakCreateAPIView,
    PimpinanGuruViewSet,
    ProfilSekolahViewSet,
)


router = DefaultRouter()
router.register("profil", ProfilSekolahViewSet, basename="profil")
router.register("pimpinan", PimpinanGuruViewSet, basename="pimpinan")
router.register("kompetensi-keahlian", KompetensiKeahlianViewSet, basename="kompetensi-keahlian")
router.register("jurusan", KompetensiKeahlianViewSet, basename="jurusan")
router.register("berita-agenda", BeritaAgendaViewSet, basename="berita-agenda")
router.register("berita", BeritaAgendaViewSet, basename="berita")
router.register("ekstrakurikuler", EkstrakurikulerViewSet, basename="ekstrakurikuler")

urlpatterns = [
    path("", include(router.urls)),
    path("kontak/", PesanKontakCreateAPIView.as_view(), name="kontak"),
    path("pesan-kontak/", PesanKontakCreateAPIView.as_view(), name="pesan-kontak"),
]
