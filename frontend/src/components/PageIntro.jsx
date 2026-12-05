export default function PageIntro({ eyebrow, title, description, dark = false }) {
  return (
    <section className={dark ? "bg-[#101b32] text-white" : "bg-slate-50 text-[#101b32]"}>
      <div className="page-shell py-14 md:py-20">
        <p className={`eyebrow ${dark ? "text-[#f5c451]" : ""}`}>{eyebrow}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-tight md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className={`mt-5 max-w-2xl text-base leading-7 ${dark ? "text-slate-300" : "text-slate-600"}`}>
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
