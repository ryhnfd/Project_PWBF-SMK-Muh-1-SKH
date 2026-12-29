import { useState } from "react";
import PageIntro from "../components/PageIntro.jsx";
import { ContentError } from "../components/ContentState.jsx";
import useApi from "../lib/useApi.js";
import { apiPost } from "../lib/api.js";
import { firstRecord } from "../lib/format.js";

const suppliedAddress =
  "Jl. Anggrek No. 2, Sukoharjo, Kec. Sukoharjo, Kabupaten Sukoharjo, Jawa Tengah";

export default function ContactPage() {
  const { data, loading, error } = useApi("profil");
  const profile = firstRecord(data);
  const address = profile?.alamat || suppliedAddress;
  const mapQuery = encodeURIComponent("SMK Muhammadiyah 1 Sukoharjo " + address);
  const [form, setForm] = useState({
    nama_pengirim: "",
    email_atau_wa: "",
    subjek: "",
    pesan: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState(false);

  function updateField(event) {
    setForm((value) => ({ ...value, [event.target.name]: event.target.value }));
    setFormError("");
    setSent(false);
  }

  async function submitForm(event) {
    event.preventDefault();
    setSubmitting(true);
    setFormError("");
    setSent(false);
    try {
      await apiPost("kontak", form);
      setSent(true);
      setForm({ nama_pengirim: "", email_atau_wa: "", subjek: "", pesan: "" });
    } catch (submitError) {
      setFormError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageIntro
        eyebrow="Kami siap membantu"
        title="Kontak & Sumber Data"
        description="Hubungi sekolah untuk informasi lebih lanjut atau kirim pertanyaan melalui formulir."
        dark
      />
      <section className="page-shell section-space">
        <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-6">
              {error && <ContentError message={error} />}
              {loading ? (
                <div className="h-72 animate-pulse rounded-3xl bg-slate-100" aria-label="Memuat informasi kontak" />
              ) : (
                <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="eyebrow">Kunjungi atau hubungi</p>
                <h2 className="mt-2 text-2xl font-black text-[#101b32]">Informasi Kontak</h2>
                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Alamat</dt>
                    <dd className="mt-1 leading-6 text-slate-800">{address}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Telepon</dt>
                    <dd className="mt-1 text-slate-800">
                      {profile?.telepon ? <a href={`tel:${profile.telepon}`} className="hover:text-[#805900]">{profile.telepon}</a> : "Belum dicantumkan pada data API."}
                    </dd>
                  </div>
                  {profile?.telepon_call_center && (
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Call Center</dt>
                      <dd className="mt-1 text-slate-800">
                        <a href={`tel:${profile.telepon_call_center}`} className="hover:text-[#805900]">{profile.telepon_call_center}</a>
                      </dd>
                    </div>
                  )}
                  {profile?.telepon_ppdb && (
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Direktur PPDB</dt>
                      <dd className="mt-1 text-slate-800">
                        <a href={`tel:${profile.telepon_ppdb}`} className="hover:text-[#805900]">{profile.telepon_ppdb}</a>
                      </dd>
                    </div>
                  )}
                  {profile?.telepon_humas && (
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Admin Humas</dt>
                      <dd className="mt-1 text-slate-800">
                        <a href={`tel:${profile.telepon_humas}`} className="hover:text-[#805900]">{profile.telepon_humas}</a>
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Email</dt>
                    <dd className="mt-1 text-slate-800">
                      {profile?.email ? <a href={`mailto:${profile.email}`} className="hover:text-[#805900]">{profile.email}</a> : "Belum dicantumkan pada data API."}
                    </dd>
                  </div>
                </dl>
                <p className="mt-5 text-xs leading-5 text-slate-500">
                  Pastikan alamat dan kontak terbaru melalui kanal resmi sekolah sebelum berkunjung.
                </p>
                </article>
              )}
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
                <iframe
                  title="Peta lokasi SMK Muhammadiyah 1 Sukoharjo"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block bg-white px-5 py-3 text-sm font-bold text-[#805900] hover:underline"
                >
                  Buka lokasi di Google Maps ↗
                </a>
              </div>
              {!loading && !error && profile?.sumber_data && <article className="rounded-3xl bg-amber-50 p-7">
                <h2 className="text-lg font-black text-[#101b32]">Transparansi Sumber Data</h2>
                <p className="prose-content mt-3 text-sm text-slate-700">{profile.sumber_data}</p>
              </article>}
              {!loading && !error && !profile?.sumber_data && (
                <article className="rounded-3xl bg-amber-50 p-7">
                  <h2 className="text-lg font-black text-[#101b32]">Transparansi Sumber Data</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    Sumber resmi belum dicantumkan pada API. Informasi pada halaman ini mengikuti
                    data yang diberikan oleh pengelola sekolah. Nama situs, akun media sosial,
                    dan dokumen resmi hanya akan ditampilkan setelah diverifikasi.
                  </p>
                </article>
              )}
            </div>

            <section className="h-fit rounded-3xl bg-[#101b32] p-7 text-white md:p-9">
              <p className="eyebrow text-[#f5c451]">Hubungi kami / tanya PPDB</p>
              <h2 className="mt-2 text-2xl font-black">Kirim Pertanyaan</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Isi formulir berikut. Data akan dikirim ke layanan kontak sekolah.
              </p>
              <form className="mt-7 space-y-5" onSubmit={submitForm}>
                <label className="block text-sm font-semibold">
                  Nama
                  <input
                    required
                    maxLength={150}
                    name="nama_pengirim"
                    value={form.nama_pengirim}
                    onChange={updateField}
                    autoComplete="name"
                    className="mt-2 w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-[#101b32] outline-none focus:border-[#f5c451] focus:ring-2 focus:ring-[#f5c451]/40"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  Email atau WhatsApp
                  <input
                    required
                    maxLength={150}
                    name="email_atau_wa"
                    value={form.email_atau_wa}
                    onChange={updateField}
                    autoComplete="email"
                    className="mt-2 w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-[#101b32] outline-none focus:border-[#f5c451] focus:ring-2 focus:ring-[#f5c451]/40"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  Subjek
                  <input
                    required
                    maxLength={200}
                    name="subjek"
                    value={form.subjek}
                    onChange={updateField}
                    placeholder="Contoh: Pertanyaan PPDB"
                    className="mt-2 w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-[#101b32] outline-none focus:border-[#f5c451] focus:ring-2 focus:ring-[#f5c451]/40"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  Pesan
                  <textarea
                    required
                    minLength={5}
                    name="pesan"
                    value={form.pesan}
                    onChange={updateField}
                    rows={5}
                    className="mt-2 w-full resize-y rounded-xl border border-white/20 bg-white px-4 py-3 text-[#101b32] outline-none focus:border-[#f5c451] focus:ring-2 focus:ring-[#f5c451]/40"
                  />
                </label>
                {formError && <p className="rounded-xl bg-red-100 p-3 text-sm text-red-900" role="alert">{formError}</p>}
                {sent && <p className="rounded-xl bg-emerald-100 p-3 text-sm text-emerald-900" role="status">Pesan berhasil dikirim. Terima kasih telah menghubungi kami.</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-[#f5c451] px-6 py-3 font-extrabold text-[#101b32] transition hover:bg-[#eab63b] disabled:cursor-wait disabled:opacity-60"
                >
                  {submitting ? "Mengirim pesan..." : "Kirim pesan"}
                </button>
              </form>
            </section>
        </div>
      </section>
    </>
  );
}
