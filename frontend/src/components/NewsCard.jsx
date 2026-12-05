import { Link } from "react-router-dom";
import { displayCategory, formatDate } from "../lib/format.js";

export default function NewsCard({ article }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-extrabold text-[#805900]">
          {displayCategory(article.kategori)}
        </span>
        <time className="text-xs text-slate-500">{formatDate(article.tanggal_publikasi)}</time>
      </div>
      <h3 className="mt-5 text-xl font-extrabold leading-snug text-[#101b32]">
        {article.slug ? (
          <Link className="hover:text-[#9b6b00]" to={`/berita/${article.slug}`}>
            {article.judul}
          </Link>
        ) : (article.judul || "Informasi sekolah")}
      </h3>
      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
        {article.ringkasan || "Ringkasan berita belum tersedia."}
      </p>
      {article.slug && (
        <Link className="mt-5 text-sm font-bold text-[#9b6b00]" to={`/berita/${article.slug}`}>
          Baca selengkapnya <span aria-hidden="true">→</span>
        </Link>
      )}
    </article>
  );
}
