import RevenueStreamsBlock from "../blocks/alibaba/RevenueStreamsBlock";
import TrustMechanismsBlock from "../blocks/alibaba/TrustMechanismsBlock";

export default function AlibabaModelPage({ onNavigate }) {
  return (
    <div>
      <RevenueStreamsBlock />
      <TrustMechanismsBlock />
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
          <p className="text-sm font-bold text-slate-200">
            جرّب تطبيق هذه الآليات عملياً في محرك محاكاة التكلفة الواصلة ومخاطر الاستيراد.
          </p>
          <button
            type="button"
            onClick={() => {
              onNavigate("simulator");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="cursor-pointer rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-black text-slate-950 transition hover:bg-amber-300 sm:text-sm"
          >
            تشغيل محرك المحاكاة الآن
          </button>
        </div>
      </div>
    </div>
  );
}
