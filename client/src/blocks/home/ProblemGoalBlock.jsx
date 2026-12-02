const RESEARCH_GOALS = [
  "توضيح الفروقات الجوهرية بين أسواق الشركات (B2B) وأسواق المستهلكين (B2C).",
  "تحليل نموذج عمل منصة Alibaba ومصادر إيراداتها.",
  "دراسة الآليات الإدارية والتقنية التي تستخدمها المنصة لبناء الثقة بين البائع والمشتري.",
  "تقديم دليل عملي للشركات المحلية للاستفادة من أسواق B2B.",
];

export default function ProblemGoalBlock() {
  return (
    <section className="border-b border-slate-800/70 bg-slate-950 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7 sm:p-9">
            <div className="inline-flex items-center gap-2 rounded-lg bg-rose-500/10 px-3 py-1 text-xs font-bold text-rose-300">
              <span>العمود الأيمن</span>
              <span>•</span>
              <span>الإشكالية البحثية</span>
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              مشكلة البحث
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
              واجهت الشركات الصغيرة والمتوسطة لعقود طويلة صعوبات كبيرة في الوصول إلى الموردين الدوليين بسبب ارتفاع تكاليف السفر، ضعف الثقة التجارية، وتعقيد إجراءات الاستيراد. يسعى هذا البحث للإجابة عن سؤال محوري: كيف أعادت أسواق B2B الرقمية، وتحديداً منصة علي بابا، صياغة قواعد التجارة الدولية وتقليل مخاطرها؟
            </p>
          </article>

          <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7 sm:p-9">
            <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
              <span>العمود الأيسر</span>
              <span>•</span>
              <span>خارطة الطريق</span>
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              أهداف البحث
            </h2>
            <ul className="mt-5 space-y-4">
              {RESEARCH_GOALS.map((goal, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-base leading-7 text-slate-200 sm:text-lg">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-xs font-extrabold text-amber-400">
                    {idx + 1}
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
