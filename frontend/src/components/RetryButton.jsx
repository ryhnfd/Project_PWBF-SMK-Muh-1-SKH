export default function RetryButton({ onClick }) {
  return (
    <button
      className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-[#101b32] hover:bg-slate-100"
      type="button"
      onClick={onClick}
    >
      Muat ulang
    </button>
  );
}
