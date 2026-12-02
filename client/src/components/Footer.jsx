export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-10 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-right lg:px-8">
        <div>
          <p className="text-sm font-bold text-slate-200">
            مشروع حلقة بحث في مادة إدارة الأعمال — الأسواق الرقمية B2B
          </p>
          <p className="mt-1 text-xs text-slate-400">
            منصة بحثية تفاعلية مبنية بهيكل كتلي (Modular) مع قاعدة بيانات MongoDB واستضافة Render.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onNavigate("swot");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="cursor-pointer rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-amber-400 transition hover:border-amber-400 hover:bg-amber-400/10"
        >
          الانتقال إلى التحليل الاستراتيجي والمراجع
        </button>
      </div>
    </footer>
  );
}
