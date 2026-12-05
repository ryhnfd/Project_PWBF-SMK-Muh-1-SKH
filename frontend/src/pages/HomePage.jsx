import { Link } from "react-router-dom";
import { useState } from "react";
import useApi from "../lib/useApi.js";
import { toList } from "../lib/api.js";
import { firstRecord } from "../lib/format.js";
import MajorCard from "../components/MajorCard.jsx";
import NewsCard from "../components/NewsCard.jsx";
import { ContentError, EmptyState, LoadingCards } from "../components/ContentState.jsx";
import RetryButton from "../components/RetryButton.jsx";

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <p className="text-3xl font-black text-[#f5c451]">{value}</p>
      <p className="mt-2 text-sm font-semibold text-slate-300">{label}</p>
    </div>
  );
}

export default function HomePage() {
  const [reload, setReload] = useState(0);
  const profileState = useApi(`profil?refresh=${reload}`);
  const majorsState = useApi(`jurusan?refresh=${reload}`);
  const clubsState = useApi(`ekstrakurikuler?refresh=${reload}`);
  const newsState = useApi(`berita?refresh=${reload}`);
  const profile = firstRecord(profileState.data);
  const majors = toList(majorsState.data);
  const clubs = toList(clubsState.data);
  const news = toList(newsState.data)
    .sort((a, b) => new Date(b.tanggal_publikasi || 0) - new Date(a.tanggal_publikasi || 0))
    .slice(0, 3);
  const refresh = () => setReload((value) => value + 1);
  const errors = [profileState.error, majorsState.error, clubsState.error, newsState.error].filter(Boolean);

  return (
    <>
      <section className="relative overflow-hidden bg-[#101b32] text-white">
        <div className="absolute -right-36 -top-40 size-[520px] rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-16 size-[270px] rounded-full border border-[#f5c451]/20" />
        <div className="page-shell relative grid min-h-[510px] items-center gap-10 py-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#f5c451]">AUM Pendidikan Menengah Kejuruan</p>
            <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl">
              {profile?.nama || "SMK Muhammadiyah 1 Sukoharjo"}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Informasi profil, kompetensi keahlian, dan kegiatan sekolah dalam satu tempat.
              Konten faktual ditampilkan berdasarkan data yang tersedia dari API sekolah.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/jurusan" className="rounded-full bg-[#f5c451] px-6 py-3 font-extrabold text-[#101b32] hover:bg-[#eab63b]">
                Jelajahi Jurusan
              </Link>
              <Link to="/kontak" className="rounded-full border border-white/30 px-6 py-3 font-bold text-white hover:bg-white/10">
                Hubungi Kami
              </Link>
            </div>
          </div>
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm">
            <span className="absolute -right-3 -top-3 grid size-14 place-items-center rounded-2xl bg-[#f5c451] text-xl font-black text-[#101b32]">
              SMK
            </span>
            <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Akreditasi</p>
            <p className="mt-3 text-5xl font-black text-white">{profile?.akreditasi || "—"}</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              {profile?.akreditasi ? "Data akreditasi dari profil sekolah." : "Informasi akreditasi belum tersedia di API."}
            </p>
            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#f5c451]">Lokasi</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {profile?.alamat || "Sukoharjo, Jawa Tengah"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="-mt-1 bg-[#101b32] pb-10">
        <div className="page-shell grid gap-3 sm:grid-cols-3">
          <Stat label="Kompetensi keahlian" value={majorsState.loading ? "…" : majorsState.error ? "—" : majors.length} />
          <Stat label="Ekstrakurikuler / ortom" value={clubsState.loading ? "…" : clubsState.error ? "—" : clubs.length} />
          <Stat label="Akreditasi" value={profileState.loading ? "…" : profile?.akreditasi || "—"} />
        </div>
      </section>

      <section className="section-space page-shell">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Belajar & bertumbuh</p>
            <h2 className="mt-2 text-3xl font-black text-[#101b32]">Kompetensi Keahlian</h2>
          </div>
          <Link className="font-bold text-[#805900] hover:text-[#101b32]" to="/jurusan">
            Semua jurusan <span aria-hidden="true">→</span>
          </Link>
        </div>
        {majorsState.loading ? <LoadingCards count={3} /> : majorsState.error ? (
          <ContentError message={majorsState.error} onRetry={refresh} />
        ) : majors.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {majors.slice(0, 3).map((major) => <MajorCard key={major.id || major.slug} major={major} />)}
          </div>
        ) : <EmptyState>Data kompetensi keahlian belum tersedia.</EmptyState>}
      </section>

      <section className="bg-slate-50">
        <div className="page-shell section-space">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Kabar sekolah</p>
              <h2 className="mt-2 text-3xl font-black text-[#101b32]">Berita & Prestasi Terbaru</h2>
            </div>
            <Link className="font-bold text-[#805900] hover:text-[#101b32]" to="/berita">
              Lihat semua <span aria-hidden="true">→</span>
            </Link>
          </div>
          {newsState.loading ? <LoadingCards count={3} /> : newsState.error ? (
            <ContentError message={newsState.error} onRetry={refresh} />
          ) : news.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {news.map((item) => <NewsCard key={item.id || item.slug} article={item} />)}
            </div>
          ) : <EmptyState>Berita dan prestasi belum tersedia.</EmptyState>}
          {errors.length > 0 && (
            <div className="mt-6 flex items-center justify-between gap-4 rounded-xl bg-amber-50 p-4 text-sm text-slate-700">
              <span>Beberapa informasi belum termuat. Server mungkin sedang cold-start.</span>
              <RetryButton onClick={refresh} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
