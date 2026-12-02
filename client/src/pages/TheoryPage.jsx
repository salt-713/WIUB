import ComparisonMatrixBlock from "../blocks/theory/ComparisonMatrixBlock";
import SupplyChainImpactBlock from "../blocks/theory/SupplyChainImpactBlock";

export default function TheoryPage({ onNavigate }) {
  return (
    <div>
      <ComparisonMatrixBlock />
      <SupplyChainImpactBlock />
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
          <p className="text-sm font-bold text-slate-200">
            انتقل إلى دراسة الحالة التطبيقية لنموذج عمل Alibaba.com وآليات بناء الثقة.
          </p>
          <button
            type="button"
            onClick={() => {
              onNavigate("alibaba");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="cursor-pointer rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-black text-slate-950 transition hover:bg-amber-300 sm:text-sm"
          >
            الانتقال إلى دراسة حالة علي بابا
          </button>
        </div>
      </div>
    </div>
  );
}
