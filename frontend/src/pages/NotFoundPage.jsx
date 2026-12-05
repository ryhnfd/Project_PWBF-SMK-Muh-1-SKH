import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="page-shell grid min-h-[55vh] place-items-center py-16 text-center">
      <div>
        <p className="eyebrow">404 · Halaman tidak ditemukan</p>
        <h1 className="mt-3 text-4xl font-black text-[#101b32]">Halaman ini tidak tersedia</h1>
        <p className="mt-4 text-slate-600">Periksa kembali alamat halaman atau kembali ke beranda.</p>
        <Link to="/" className="mt-7 inline-flex rounded-full bg-[#101b32] px-6 py-3 font-bold text-white hover:bg-slate-800">
          Kembali ke beranda
        </Link>
      </div>
    </section>
  );
}
