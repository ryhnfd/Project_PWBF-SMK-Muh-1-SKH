import { Link, useParams } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";
import { ContentError, EmptyState } from "../components/ContentState.jsx";
import useApi from "../lib/useApi.js";
import { displayCategory, firstRecord, formatDate } from "../lib/format.js";

export default function NewsDetailPage() {
  const { slug } = useParams();
  const { data, loading, error } = useApi(`berita/${encodeURIComponent(slug)}`);
  const article = firstRecord(data);

  return (
    <>
      <PageIntro
        eyebrow={article ? displayCategory(article.kategori) : "Berita & agenda"}
        title={article?.judul || "Detail Berita"}
        description={article ? formatDate(article.tanggal_publikasi) : ""}
        dark
      />
      <section className="page-shell section-space">
        {loading ? (
          <div className="animate-pulse space-y-4">
            <div className="h-5 w-36 rounded bg-slate-200" />
            <div className="h-5 w-full rounded bg-slate-100" />
            <div className="h-5 w-5/6 rounded bg-slate-100" />
          </div>
        ) : error ? <ContentError message={error} /> : article ? (
          <article className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold text-[#805900]">
              {displayCategory(article.kategori)} · {formatDate(article.tanggal_publikasi)}
            </p>
            <div className="prose-content mt-7 text-lg text-slate-700">
              {article.isi || article.ringkasan || "Isi artikel belum tersedia."}
            </div>
            {article.sumber_data && (
              <p className="mt-8 border-t border-slate-200 pt-5 text-sm text-slate-500">
                Sumber: {article.sumber_data}
              </p>
            )}
          </article>
        ) : <EmptyState>Artikel tidak ditemukan.</EmptyState>}
        <Link to="/berita" className="mt-10 inline-flex font-bold text-[#805900] hover:text-[#101b32]">
          ← Kembali ke berita & agenda
        </Link>
      </section>
    </>
  );
}
