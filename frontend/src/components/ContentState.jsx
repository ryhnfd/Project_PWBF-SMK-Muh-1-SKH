export function LoadingCards({ count = 3 }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Memuat konten">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6">
          <div className="h-3 w-24 rounded bg-slate-200" />
          <div className="mt-5 h-6 w-3/4 rounded bg-slate-200" />
          <div className="mt-4 h-3 w-full rounded bg-slate-100" />
          <div className="mt-2 h-3 w-5/6 rounded bg-slate-100" />
          <div className="mt-7 h-4 w-28 rounded bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

export function ContentError({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6" role="alert">
      <h2 className="font-bold text-[#101b32]">Data belum dapat dimuat</h2>
      <p className="mt-2 text-sm leading-6 text-slate-700">{message}</p>
      {onRetry && (
        <button
          className="mt-4 rounded-full bg-[#101b32] px-5 py-2 text-sm font-bold text-white hover:bg-slate-800"
          type="button"
          onClick={onRetry}
        >
          Coba lagi
        </button>
      )}
    </div>
  );
}

export function EmptyState({ children = "Informasi ini belum tersedia." }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center text-slate-600">
      {children}
    </div>
  );
}
