const MECHANISMS = [
  {
    title: "ضمان التجارة (Trade Assurance)",
    detail:
      "آلية لحماية طلبات الشراء المؤهلة عبر ربط سداد المستحقات بشروط التسليم، الجودة، ومواعيد الشحن المتفق عليها.",
  },
  {
    title: "التحقق والتدقيق الميداني (Verified Supplier)",
    detail:
      "فحص السجلات القانونية والقدرات الإنتاجية للموردين عبر جهات تفتيش مستقلة لتقليل مخاطر الشركات الوهمية.",
  },
  {
    title: "تقييمات الأداء وسجل المعاملات",
    detail:
      "عرض مؤشرات الأداء مثل سرعة الاستجابة، الالتزام بمواعيد الشحن، وتقييمات المشترين السابقين لدعم قرار الشراء.",
  },
  {
    title: "توثيق العقود والمواصفات (RFQ)",
    detail:
      "تحديد المواصفات الفنية، الكميات، وشروط الشحن بوضوح قبل التنفيذ لتقليل النزاعات التجارية.",
  },
];

export default function TrustMechanismsBlock({ onStartSimulator }) {
  return (
    <section className="bg-slate-950 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          آليات بناء الثقة وحماية حقوق الأطراف
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
          تُعد الثقة حجر الزاوية في التجارة الدولية بين الشركات، وتعتمد المنصة على أدوات مؤسسية وتقنية لتقليل عدم تماثل المعلومات.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {MECHANISMS.map((m, i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <h3 className="text-lg font-extrabold text-amber-300">{m.title}</h3>
              <p className="mt-2.5 text-sm leading-7 text-slate-300 sm:text-base">{m.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => {
              onStartSimulator("simulator");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="cursor-pointer rounded-xl bg-amber-400 px-7 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300 sm:text-base"
          >
            جرّب قرارات الاستيراد في المحاكي التفاعلي ←
          </button>
        </div>
      </div>
    </section>
  );
}
