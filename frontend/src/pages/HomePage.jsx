import { useState } from "react";
import { Link } from "react-router-dom";
import { ContentError, EmptyState, LoadingCards } from "../components/ContentState.jsx";
import MajorCard from "../components/MajorCard.jsx";
import NewsCard from "../components/NewsCard.jsx";
import RetryButton from "../components/RetryButton.jsx";
import useApi from "../lib/useApi.js";
import { toList } from "../lib/api.js";
import { firstRecord } from "../lib/format.js";

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

function Stat({ label, value, note }) {
  return (
    <div className="border-l border-slate-200 pl-5 first:border-0 first:pl-0">
      <p className="text-3xl font-black tracking-tight text-[#101b32]">{value}</p>
      <p className="mt-1 text-sm font-bold text-[#101b32]">{label}</p>
      <p className="mt-1 text-xs text-slate-500">{note}</p>
    </div>
  );
}

export default function HomePage() {
  const [reload, setReload] = useState(0);
  const profileState = useApi(`profil?refresh=${reload}`);
  const majorsState = useApi(`jurusan?refresh=${reload}`);
  const newsState = useApi(`berita?refresh=${reload}`);
  const profile = firstRecord(profileState.data);
  const majors = toList(majorsState.data);
  const news = toList(newsState.data)
    .sort((a, b) => new Date(b.tanggal_publikasi || 0) - new Date(a.tanggal_publikasi || 0))
    .slice(0, 3);
  const refresh = () => setReload((value) => value + 1);
  const errors = [profileState.error, majorsState.error, newsState.error].filter(Boolean);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#101b32] text-white">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-70"
          style={{ backgroundImage: "radial-gradient(ellipse at 82% 45%, rgba(245,196,81,.16), transparent 38%), radial-gradient(ellipse at 5% 100%, rgba(62,95,118,.34), transparent 44%)" }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -right-36 -top-56 -z-10 size-[600px] rounded-full border border-white/[0.08]" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-12 -top-32 -z-10 size-[350px] rounded-full border border-[#f5c451]/20" aria-hidden="true" />
        <div className="page-shell grid items-center gap-12 py-14 sm:py-20 lg:min-h-[590px] lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:py-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold tracking-wide text-slate-200">
              <span className="size-2 rounded-full bg-[#f5c451]" aria-hidden="true" />
              Pendidikan vokasi · Sukoharjo
            </p>
            <h1 className="mt-7 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.55rem]">
              {profile?.nama || "SMK Muhammadiyah 1 Sukoharjo"}
            </h1>
            <p className="mt-5 max-w-xl text-lg font-bold leading-8 text-[#f5c451] sm:text-xl">
              SMK Berkemajuan, Disiplin, Cerdas, Sukses
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              Tempat untuk mengenali potensi, mengasah kompetensi, dan menyiapkan langkah menuju masa depan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/jurusan"
                className="inline-flex items-center gap-3 rounded-full bg-[#f5c451] px-6 py-3.5 text-sm font-extrabold text-[#101b32] transition hover:-translate-y-0.5 hover:bg-[#ffda78]"
              >
                Temukan jurusan <ArrowIcon />
              </Link>
              <Link
                to="/profil"
                className="inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/10"
              >
                Kenali sekolah <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-3 text-sm text-slate-300">
              <span className="flex -space-x-2" aria-hidden="true">
                <span className="grid size-8 place-items-center rounded-full border-2 border-[#101b32] bg-[#f5c451] text-xs font-black text-[#101b32]">S</span>
                <span className="grid size-8 place-items-center rounded-full border-2 border-[#101b32] bg-[#dfe8df] text-xs font-black text-[#101b32]">M</span>
                <span className="grid size-8 place-items-center rounded-full border-2 border-[#101b32] bg-[#9fb5a4] text-xs font-black text-white">K</span>
              </span>
              <span>Belajar dengan nilai, bertumbuh dengan keterampilan.</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[470px]">
            <div className="absolute -bottom-5 -left-5 h-2/3 w-2/3 rounded-[2rem] bg-[#f5c451]" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem] bg-[#f3efe3] p-5 shadow-2xl shadow-black/20 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div className="rounded-lg bg-white px-2 py-1.5">
                  <img
                    src="/logo-smkmutuharjo.png"
                    alt="Logo SMK Muhammadiyah 1 Sukoharjo"
                    className="h-10 w-auto object-contain"
                  />
                </div>
                <span className="rounded-full bg-[#101b32] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#f5c451]">
                  Ruang bertumbuh
                </span>
              </div>
              <figure className="mt-3">
                <div className="aspect-[1.3] overflow-hidden rounded-xl bg-[#e8eef0]">
                  <img
                    src="/praktik-komputer-smkmutuharjo.jpg"
                    alt="Siswa SMK Mutuharjo mengikuti kegiatan praktik komputer di laboratorium"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-[10px] font-medium text-slate-500">
                  Foto kegiatan praktik komputer ·{" "}
                  <a
                    href="https://smkmuh1-skh.sch.id/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[#805900] hover:underline"
                  >
                    Sumber resmi sekolah
                  </a>
                </figcaption>
              </figure>
              <div className="flex items-end justify-between gap-4 border-t border-[#101b32]/10 pt-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#805900]">Melangkah bersama</p>
                  <p className="mt-1 text-lg font-black text-[#101b32]">Siapkan masa depanmu.</p>
                </div>
                <Link
                  to="/kontak"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f5c451] text-xl font-bold text-[#101b32] transition hover:bg-[#eab63b]"
                  aria-label="Hubungi sekolah"
                >
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="page-shell grid gap-6 py-8 sm:grid-cols-3 sm:gap-8">
          <Stat
            label="Kompetensi keahlian"
            value={majorsState.loading ? "…" : majorsState.error ? "—" : majors.length}
            note={majorsState.error ? "Data belum termuat" : "Pilihan bidang keahlian"}
          />
          <Stat
            label="Akreditasi sekolah"
            value={profileState.loading ? "…" : profile?.akreditasi || "—"}
            note={profile?.akreditasi ? "Informasi dari profil sekolah" : "Data belum dicantumkan"}
          />
          <Stat label="Lingkungan belajar" value="SMK" note="Pendidikan menengah kejuruan" />
        </div>
      </section>

      <section className="page-shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
        <div>
          <p className="eyebrow">Kenali lebih dekat</p>
          <h2 className="mt-3 max-w-lg text-3xl font-black leading-tight tracking-tight text-[#101b32] sm:text-4xl">
            Bekal keterampilan untuk membuka lebih banyak peluang.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
            {profile?.sejarah || "Kenali lingkungan belajar, arah pendidikan, dan perjalanan SMK Muhammadiyah 1 Sukoharjo."}
          </p>
          <Link to="/profil" className="mt-6 inline-flex items-center gap-2 font-extrabold text-[#805900] transition hover:gap-3">
            Selengkapnya tentang sekolah <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-3xl bg-[#101b32] p-7 text-white sm:col-span-2 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow text-[#f5c451]">Arah pendidikan</p>
              <span className="grid size-11 place-items-center rounded-full bg-white/10 text-xl text-[#f5c451]" aria-hidden="true">✳</span>
            </div>
            <h3 className="mt-4 text-xl font-extrabold">Visi sekolah</h3>
            <p className="mt-3 max-w-2xl whitespace-pre-line text-sm leading-7 text-slate-300">
              {profile?.visi || "Informasi visi sekolah akan ditampilkan setelah data profil dilengkapi."}
            </p>
          </article>
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.13em] text-slate-500">Lokasi</p>
            <p className="mt-3 text-sm font-semibold leading-6 text-[#101b32]">
              {profile?.alamat || "Sukoharjo, Jawa Tengah"}
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.13em] text-slate-500">Ingin bertanya?</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">Tim sekolah siap membantu menjawab pertanyaanmu.</p>
            <Link to="/kontak" className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-[#805900]">
              Hubungi kami <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f4]">
        <div className="page-shell py-16 sm:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Belajar sesuai minat</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#101b32]">Temukan bidangmu.</h2>
            </div>
            <Link className="inline-flex items-center gap-2 font-bold text-[#805900] hover:text-[#101b32]" to="/jurusan">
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
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Cerita dari sekolah</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#101b32]">Kabar terbaru.</h2>
          </div>
          <Link className="inline-flex items-center gap-2 font-bold text-[#805900] hover:text-[#101b32]" to="/berita">
            Lihat semua berita <span aria-hidden="true">→</span>
          </Link>
        </div>
        {newsState.loading ? <LoadingCards count={3} /> : newsState.error ? (
          <ContentError message={newsState.error} onRetry={refresh} />
        ) : news.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((item) => <NewsCard key={item.id || item.slug} article={item} />)}
          </div>
        ) : <EmptyState>Berita dan informasi sekolah belum tersedia.</EmptyState>}
        {errors.length > 0 && (
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-slate-700">
            <span>Beberapa informasi belum termuat. Silakan coba muat ulang.</span>
            <RetryButton onClick={refresh} />
          </div>
        )}
      </section>

      <section className="page-shell pb-16 sm:pb-20">
        <div className="flex flex-col gap-6 rounded-[2rem] bg-[#f5c451] p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#805900]">Langkah berikutnya dimulai di sini</p>
            <h2 className="mt-2 text-2xl font-black leading-tight text-[#101b32] sm:text-3xl">Punya pertanyaan tentang sekolah atau jurusan?</h2>
          </div>
          <Link
            to="/kontak"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#101b32] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#233454]"
          >
            Hubungi sekolah <ArrowIcon />
          </Link>
        </div>
      </section>
    </>
  );
}
