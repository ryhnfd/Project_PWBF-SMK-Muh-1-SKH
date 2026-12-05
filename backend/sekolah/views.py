from rest_framework.generics import CreateAPIView
from rest_framework.viewsets import ReadOnlyModelViewSet

from .models import (
    BeritaAgenda,
    Ekstrakurikuler,
    KompetensiKeahlian,
    PimpinanGuru,
    ProfilSekolah,
)
from .serializers import (
    BeritaAgendaSerializer,
    EkstrakurikulerSerializer,
    KompetensiKeahlianSerializer,
    PesanKontakSerializer,
    PimpinanGuruSerializer,
    ProfilSekolahSerializer,
)


class ProfilSekolahViewSet(ReadOnlyModelViewSet):
    queryset = ProfilSekolah.objects.all()
    serializer_class = ProfilSekolahSerializer


class PimpinanGuruViewSet(ReadOnlyModelViewSet):
    queryset = PimpinanGuru.objects.all()
    serializer_class = PimpinanGuruSerializer


class KompetensiKeahlianViewSet(ReadOnlyModelViewSet):
    queryset = KompetensiKeahlian.objects.all()
    serializer_class = KompetensiKeahlianSerializer
    lookup_field = "slug"


class BeritaAgendaViewSet(ReadOnlyModelViewSet):
    queryset = BeritaAgenda.objects.all()
    serializer_class = BeritaAgendaSerializer
    lookup_field = "slug"


class EkstrakurikulerViewSet(ReadOnlyModelViewSet):
    queryset = Ekstrakurikuler.objects.all()
    serializer_class = EkstrakurikulerSerializer


class PesanKontakCreateAPIView(CreateAPIView):
    serializer_class = PesanKontakSerializer
