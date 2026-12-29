import PageIntro from "../components/PageIntro.jsx";
import { ContentError, EmptyState, LoadingCards } from "../components/ContentState.jsx";
import useApi from "../lib/useApi.js";
import { toList } from "../lib/api.js";
import { firstRecord } from "../lib/format.js";

export default function ProfilePage() {
  const profileState = useApi("profil");
  const leadersState = useApi("pimpinan");
  const profile = firstRecord(profileState.data);
  const leaders = toList(leadersState.data);

  return (
    <>
      <PageIntro
        eyebrow="Mengenal sekolah"
        title="Profil Sekolah"
        description="Sejarah, visi, misi, dan jajaran pimpinan yang bersumber dari data sekolah."
        dark
      />
      <section className="page-shell section-space">
        {profileState.loading ? <LoadingCards count={1} /> : profileState.error ? (
          <ContentError message={profileState.error} />
        ) : profile ? (
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
            <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="eyebrow">Perjalanan</p>
              <h2 className="mt-2 text-2xl font-black text-[#101b32]">Sejarah Singkat</h2>
              <p className="prose-content mt-5 text-slate-600">
                {profile.sejarah || "Informasi sejarah belum tersedia di API sekolah."}
              </p>
            </article>
            <div className="space-y-6">
              <article className="rounded-3xl bg-[#101b32] p-7 text-white">
                <p className="eyebrow text-[#f5c451]">Arah pendidikan</p>
                <h2 className="mt-2 text-2xl font-black">Visi</h2>
                <p className="prose-content mt-4 text-slate-200">
                  {profile.visi || "Visi sekolah belum tersedia di API."}
                </p>
              </article>
              <article className="rounded-3xl border border-[#f1d796] bg-amber-50 p-7">
                <p className="eyebrow">Langkah bersama</p>
                <h2 className="mt-2 text-2xl font-black text-[#101b32]">Misi</h2>
                <p className="prose-content mt-4 text-slate-700">
                  {profile.misi || "Misi sekolah belum tersedia di API."}
                </p>
              </article>
            </div>
          </div>
        ) : <EmptyState>Profil sekolah belum tersedia.</EmptyState>}
        {profile && (profile.slogan || profile.motto || profile.tujuan || profile.fasilitas) && (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {(profile.slogan || profile.motto) && (
              <article className="rounded-3xl bg-[#101b32] p-7 text-white md:col-span-2">
                <p className="eyebrow text-[#f5c451]">Nilai sekolah</p>
                {profile.slogan && (
                  <>
                    <h2 className="mt-3 text-xl font-black">Slogan</h2>
                    <p className="prose-content mt-2 text-slate-200">{profile.slogan}</p>
                  </>
                )}
                {profile.motto && (
                  <p className="mt-4 font-extrabold text-[#f5c451]">{profile.motto}</p>
                )}
              </article>
            )}
            {profile.tujuan && (
              <article className="rounded-3xl border border-slate-200 bg-white p-7">
                <p className="eyebrow">Hasil yang dituju</p>
                <h2 className="mt-2 text-2xl font-black text-[#101b32]">Tujuan Pendidikan</h2>
                <p className="prose-content mt-4 text-slate-600">{profile.tujuan}</p>
              </article>
            )}
            {profile.fasilitas && (
              <article className="rounded-3xl border border-slate-200 bg-white p-7">
                <p className="eyebrow">Sarana belajar</p>
                <h2 className="mt-2 text-2xl font-black text-[#101b32]">Fasilitas</h2>
                <ul className="mt-4 space-y-3">
                  {profile.fasilitas.split("\n").filter(Boolean).map((facility) => (
                    <li key={facility} className="flex gap-3 text-sm leading-6 text-slate-600">
                      <span className="font-black text-[#b98512]" aria-hidden="true">✓</span>
                      <span>{facility}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )}
          </div>
        )}
      </section>
      <section className="bg-slate-50">
        <div className="page-shell section-space">
          <p className="eyebrow">Pengelola pendidikan</p>
          <h2 className="mt-2 text-3xl font-black text-[#101b32]">Pimpinan Sekolah</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Informasi pimpinan ditampilkan sebagai pejabat publik berdasarkan data yang dipublikasikan sekolah.
          </p>
          <div className="mt-8">
            {leadersState.loading ? <LoadingCards count={3} /> : leadersState.error ? (
              <ContentError message={leadersState.error} />
            ) : leaders.length ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {leaders.map((person) => (
                  <article key={person.id || `${person.nama}-${person.jabatan}`} className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="grid size-14 place-items-center rounded-full bg-[#101b32] text-lg font-black text-[#f5c451]" aria-hidden="true">
                      {(person.nama || "?").trim().charAt(0).toUpperCase()}
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-[#101b32]">{person.nama}</h3>
                    <p className="mt-1 font-semibold text-[#805900]">{person.jabatan}</p>
                    {person.bidang_studi && <p className="mt-2 text-sm text-slate-600">{person.bidang_studi}</p>}
                  </article>
                ))}
              </div>
            ) : <EmptyState>Data pimpinan belum tersedia di API.</EmptyState>}
          </div>
        </div>
      </section>
    </>
  );
}
