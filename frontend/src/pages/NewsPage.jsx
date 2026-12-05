import { useMemo, useState } from "react";
import PageIntro from "../components/PageIntro.jsx";
import { ContentError, EmptyState, LoadingCards } from "../components/ContentState.jsx";
import NewsCard from "../components/NewsCard.jsx";
import useApi from "../lib/useApi.js";
import { toList } from "../lib/api.js";

const categories = [
  { label: "Semua", value: "all" },
  { label: "Berita", value: "berita" },
  { label: "Prestasi", value: "prestasi" },
  { label: "Pengumuman", value: "pengumuman" },
];

export default function NewsPage() {
  const [category, setCategory] = useState("all");
  const { data, loading, error } = useApi("berita");
  const articles = useMemo(() => {
    const list = toList(data).sort(
      (a, b) => new Date(b.tanggal_publikasi || 0) - new Date(a.tanggal_publikasi || 0),
    );
    return category === "all"
      ? list
      : list.filter((item) => (item.kategori || "").toLowerCase() === category);
  }, [data, category]);

  return (
    <>
      <PageIntro
        eyebrow="Informasi sekolah"
        title="Berita & Agenda"
        description="Ikuti informasi, prestasi, dan pengumuman dari sekolah. Konten ditampilkan sesuai data API."
        dark
      />
      <section className="page-shell section-space">
        <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter kategori berita">
          {categories.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setCategory(item.value)}
              aria-pressed={category === item.value}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                category === item.value
                  ? "bg-[#101b32] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-[#d8a52e]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        {loading ? <LoadingCards count={6} /> : error ? <ContentError message={error} /> : articles.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => <NewsCard key={article.id || article.slug} article={article} />)}
          </div>
        ) : <EmptyState>{category === "all" ? "Berita dan agenda belum tersedia." : "Belum ada konten pada kategori ini."}</EmptyState>}
      </section>
    </>
  );
}
