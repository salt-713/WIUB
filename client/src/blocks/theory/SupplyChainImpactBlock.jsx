const PILLARS = [
  {
    number: "01",
    title: "تقليص الوسطاء التقليديين",
    description:
      "تمكّن المنصات الرقمية المصانع والموردين من الوصول المباشر إلى التجار والمستوردين، مما يقلص الحلقات الوسيطة غير الضرورية ويحسن هوامش الربح.",
  },
  {
    number: "02",
    title: "شفافية الأسعار والمواصفات (RFQ)",
    description:
      "تتيح طلبات عروض الأسعار الموحدة مقارنة العروض والقدرات الإنتاجية بسرعة بدلاً من الاعتماد على وسطاء محليين بمعلومات غير مكتملة.",
  },
  {
    number: "03",
    title: "تكامل اللوجستيات والتمويل",
    description:
      "ربط عمليات التوريد بالشحن البحري والجوي، الفحص المسبق للجودة، وحلول الدفع الآمن يجعل سلسلة الإمداد أكثر مرونة وسرعة في الاستجابة.",
  },
];

export default function SupplyChainImpactBlock({ onNextPage }) {
  return (
    <section className="bg-slate-950 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          كيف تغيّر أسواق B2B سلاسل الإمداد؟
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((item) => (
            <article
              key={item.number}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <span className="text-2xl font-black text-amber-400">{item.number}</span>
              <h3 className="mt-3 text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => {
              onNextPage("alibaba");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="cursor-pointer rounded-xl bg-amber-400 px-7 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300 sm:text-base"
          >
            الانتقال إلى دراسة حالة: نموذج عمل علي بابا ←
          </button>
        </div>
      </div>
    </section>
  );
}
