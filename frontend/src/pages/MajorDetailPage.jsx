import { Link, useParams } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";
import { ContentError, EmptyState, LoadingCards } from "../components/ContentState.jsx";
import useApi from "../lib/useApi.js";
import { firstRecord } from "../lib/format.js";

export default function MajorDetailPage() {
  const { slug } = useParams();
  const { data, loading, error } = useApi(`jurusan/${encodeURIComponent(slug)}`);
  const major = firstRecord(data);

  return (
    <>
      <PageIntro
        eyebrow="Kompetensi keahlian"
        title={major?.nama_jurusan || "Detail Jurusan"}
        description={major?.kode_jurusan || ""}
        dark
      />
      <section className="page-shell section-space">
        {loading ? <LoadingCards count={1} /> : error ? <ContentError message={error} /> : major ? (
          <div className="grid gap-6 lg:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm lg:col-span-2">
              <p className="eyebrow">Tentang program</p>
              <h2 className="mt-2 text-2xl font-black text-[#101b32]">Deskripsi</h2>
              <p className="prose-content mt-4 text-slate-600">
                {major.deskripsi || "Deskripsi jurusan belum tersedia."}
              </p>
            </article>
            <div className="space-y-6">
              <article className="rounded-3xl bg-amber-50 p-7">
                <h2 className="text-xl font-black text-[#101b32]">Prospek Kerja</h2>
                <p className="prose-content mt-4 text-slate-700">
                  {major.prospek_kerja || "Informasi prospek kerja belum tersedia."}
                </p>
              </article>
              <article className="rounded-3xl bg-[#101b32] p-7 text-white">
                <h2 className="text-xl font-black">Fasilitas Praktik</h2>
                <p className="prose-content mt-4 text-slate-200">
                  {major.fasilitas_lab || "Informasi fasilitas praktik belum tersedia."}
                </p>
              </article>
            </div>
          </div>
        ) : <EmptyState>Jurusan tidak ditemukan.</EmptyState>}
        <Link to="/jurusan" className="mt-8 inline-flex font-bold text-[#805900] hover:text-[#101b32]">
          ← Kembali ke daftar jurusan
        </Link>
      </section>
    </>
  );
}
