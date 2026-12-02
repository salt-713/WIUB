const PAGE_CARDS = [
  {
    targetPage: "theory",
    badge: "البطاقة 1",
    title: "الإطار النظري (B2B vs B2C)",
    description: "مقارنة شاملة بين سلوك المشتري الفردي والمشتري التجاري.",
  },
  {
    targetPage: "alibaba",
    badge: "البطاقة 2",
    title: "تشريح نموذج علي بابا",
    description: "كيف تربح المنصة وكيف تضمن حقوق الأطراف؟",
  },
  {
    targetPage: "simulator",
    badge: "البطاقة 3",
    title: "محاكاة صفقة دولية",
    description: "تجربة تفاعلية لخطوات الاستيراد واختبار جاهزية شركتك.",
  },
  {
    targetPage: "swot",
    badge: "البطاقة 4",
    title: "التحليل الاستراتيجي (SWOT)",
    description: "نقاط القوة والتحديات التي تواجه عملاق التجارة الصيني.",
  },
];

export default function NavigationCardsBlock({ onNavigate }) {
  const goTo = (pageId) => {
    onNavigate(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="bg-slate-950 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            خريطة التنقل في الموقع (دليل الصفحات)
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            اختر المحور البحثي أو التفاعلي للانتقال المباشر إلى محتواه
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PAGE_CARDS.map((card) => (
            <button
              key={card.targetPage}
              type="button"
              onClick={() => goTo(card.targetPage)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-right transition hover:-translate-y-1 hover:border-amber-400/60 hover:bg-slate-900 focus:ring-2 focus:ring-amber-400 focus:outline-none"
            >
              <div>
                <span className="inline-block rounded-md bg-amber-400/10 px-2.5 py-1 text-xs font-bold text-amber-400">
                  {card.badge}
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-white transition group-hover:text-amber-300">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {card.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4 text-xs font-bold text-amber-400">
                <span>استكشاف الصفحة</span>
                <span className="transition-transform group-hover:-translate-x-1">←</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
