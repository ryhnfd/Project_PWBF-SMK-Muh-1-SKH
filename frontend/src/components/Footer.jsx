import { Link } from "react-router-dom";
import useApi from "../lib/useApi.js";
import { firstRecord } from "../lib/format.js";

export default function Footer() {
  const { data } = useApi("profil");
  const profile = firstRecord(data);
  const sources = (profile?.sumber_data || "")
    .split(/\n|,/)
    .map((source) => source.trim())
    .filter(Boolean);

  return (
    <footer className="bg-[#101b32] text-slate-300">
      <div className="page-shell grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <a
            className="inline-flex rounded-lg bg-white px-2 py-1"
            href="https://smkmuh1-skh.sch.id/"
            target="_blank"
            rel="noreferrer"
            aria-label="Website resmi SMK Muhammadiyah 1 Sukoharjo"
          >
            <img
              src="/logo-smkmutuharjo.png"
              alt="Logo SMK Mutuharjo"
              className="h-12 w-auto object-contain"
            />
          </a>
          <p className="mt-4 text-lg font-extrabold text-white">SMK Muhammadiyah 1 Sukoharjo</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
            Informasi sekolah disajikan berdasarkan data yang tersedia dari API.
            Silakan konfirmasi informasi yang belum tercantum melalui kanal resmi sekolah.
          </p>
          <a
            className="mt-3 inline-block text-sm font-semibold text-[#f5c451] hover:text-white"
            href="https://smkmuh1-skh.sch.id/"
            target="_blank"
            rel="noreferrer"
          >
            smkmuh1-skh.sch.id ↗
          </a>
        </div>
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#f5c451]">
            Jelajahi
          </h2>
          <div className="mt-4 flex flex-col items-start gap-2 text-sm">
            <Link className="hover:text-white" to="/profil">Profil sekolah</Link>
            <Link className="hover:text-white" to="/jurusan">Kompetensi keahlian</Link>
            <Link className="hover:text-white" to="/berita">Berita & agenda</Link>
            <Link className="hover:text-white" to="/kontak">Kontak & sumber data</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#f5c451]">
            Sumber data resmi
          </h2>
          {sources.length ? (
            <ul className="mt-4 space-y-2 text-sm">
              {sources.map((source, index) => <li key={`${source}-${index}`}>{source}</li>)}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Belum dicantumkan pada data API. Daftar sumber resmi akan ditampilkan
              setelah diverifikasi dan dimasukkan oleh pengelola.
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="page-shell flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SMK Muhammadiyah 1 Sukoharjo</p>
          <p>Atribusi: Tugas 2 Pemrograman Web berbasis Framework (TIF1336)</p>
        </div>
      </div>
    </footer>
  );
}
