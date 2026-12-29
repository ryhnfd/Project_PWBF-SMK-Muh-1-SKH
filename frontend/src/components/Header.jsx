import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Beranda", end: true },
  { to: "/profil", label: "Profil" },
  { to: "/jurusan", label: "Jurusan" },
  { to: "/berita", label: "Berita" },
  { to: "/kontak", label: "Kontak" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="page-shell flex min-h-[76px] items-center justify-between gap-5">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2"
          onClick={() => setOpen(false)}
          aria-label="SMK Muhammadiyah 1 Sukoharjo — beranda"
        >
          <img
            src="/logo-smkmutuharjo.png"
            alt="Logo SMK Mutuharjo"
            className="h-11 w-[133px] shrink-0 object-contain"
          />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-extrabold text-[#101b32] sm:text-base">
              Muhammadiyah 1
            </span>
            <span className="block text-xs font-semibold tracking-wide text-slate-500">
              Sukoharjo
            </span>
          </span>
        </Link>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg border border-slate-200 text-[#101b32] md:hidden"
          aria-expanded={open}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="text-xl" aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>

        <nav
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-slate-200 bg-white p-4 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:p-0 md:shadow-none`}
          aria-label="Navigasi utama"
        >
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-bold transition ${
                  isActive
                    ? "bg-[#101b32] text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-[#101b32]"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/kontak"
            onClick={() => setOpen(false)}
            className="ml-1 rounded-full bg-[#f5c451] px-5 py-2.5 text-center text-sm font-extrabold text-[#101b32] transition hover:bg-[#eab63b]"
          >
            Tanya PPDB
          </Link>
        </nav>
      </div>
    </header>
  );
}
