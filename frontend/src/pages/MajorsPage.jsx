import PageIntro from "../components/PageIntro.jsx";
import { ContentError, EmptyState, LoadingCards } from "../components/ContentState.jsx";
import MajorCard from "../components/MajorCard.jsx";
import useApi from "../lib/useApi.js";
import { toList } from "../lib/api.js";

export default function MajorsPage() {
  const { data, loading, error } = useApi("jurusan");
  const majors = toList(data);
  return (
    <>
      <PageIntro
        eyebrow="Belajar sesuai minat"
        title="Kompetensi Keahlian"
        description="Kenali program keahlian, prospek kerja, dan fasilitas praktik berdasarkan data yang dipublikasikan sekolah."
        dark
      />
      <section className="page-shell section-space">
        {loading ? <LoadingCards count={6} /> : error ? <ContentError message={error} /> : majors.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {majors.map((major) => <MajorCard key={major.id || major.slug} major={major} />)}
          </div>
        ) : <EmptyState>Daftar kompetensi keahlian belum tersedia di API.</EmptyState>}
      </section>
    </>
  );
}
