export default function HeroBlock({ onStartResearch }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-bold text-amber-300 sm:text-sm">
          مشروع حلقة بحث — إدارة الأعمال والتجارة الدولية
        </span>

        <h1 className="mt-6 text-3xl leading-tight font-black text-white sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-tight">
          دور الأسواق الرقمية بين الشركات (B2B) في تطوير سلاسل الإمداد والتجارة الدولية
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed font-medium text-slate-300 sm:text-xl">
          دراسة حالة تحليلية لمنصة علي بابا (Alibaba.com) — مشروع حلقة بحث في مادة إدارة الأعمال.
        </p>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onStartResearch}
            className="cursor-pointer rounded-xl bg-amber-400 px-8 py-4 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-400/20 transition hover:-translate-y-0.5 hover:bg-amber-300 focus:ring-4 focus:ring-amber-400/40 focus:outline-none sm:text-lg"
          >
            ابدأ استكشاف البحث
          </button>
        </div>
      </div>
    </section>
  );
}
