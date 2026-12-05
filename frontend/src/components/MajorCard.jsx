import { Link } from "react-router-dom";

export default function MajorCard({ major }) {
  return (
    <Link
      to={`/jurusan/${major.slug}`}
      className="group flex min-h-56 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#d8a52e] hover:shadow-lg"
    >
      <span className="grid size-11 place-items-center rounded-xl bg-[#101b32] text-sm font-black text-[#f5c451]">
        {major.kode_jurusan || "SMK"}
      </span>
      <h3 className="mt-5 text-xl font-extrabold text-[#101b32] group-hover:text-[#9b6b00]">
        {major.nama_jurusan || "Kompetensi keahlian"}
      </h3>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
        {major.deskripsi || "Deskripsi kompetensi keahlian belum tersedia."}
      </p>
      <span className="mt-auto pt-5 text-sm font-bold text-[#9b6b00]">
        Lihat detail <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
