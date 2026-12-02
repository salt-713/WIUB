import { useState } from "react";

const SWOT_DATA = {
  strengths: {
    title: "نقاط القوة (Strengths)",
    style: "border-emerald-500/30 bg-emerald-950/20 text-emerald-300",
    points: [
      "شبكة ضخمة من المصانع والموردين وتنوع واسع في فئات المنتجات والكميات.",
      "تكامل أدوات البحث، عروض الأسعار، وخدمات الدعم التجاري واللوجستي ضمن منصة واحدة.",
      "خبرة تشغيلية متراكمة في ربط الأسواق الناشئة بالأسواق العالمية.",
    ],
  },
  weaknesses: {
    title: "نقاط الضعف (Weaknesses)",
    style: "border-rose-500/30 bg-rose-950/20 text-rose-300",
    points: [
      "تفاوت جودة المنتجات أو التزام بعض الموردين الصغار يتطلب فحصاً إضافياً من المشتري.",
      "تعقيد إجراءات التخليص والرسوم الجمركية في الدول المستوردة خارج نطاق المنصة المباشر.",
      "حاجة المستوردين الجدد إلى فهم دقيق لمصطلحات التجارة الدولية (Incoterms) وشروط الدفع.",
    ],
  },
  opportunities: {
    title: "الفرص (Opportunities)",
    style: "border-sky-500/30 bg-sky-950/20 text-sky-300",
    points: [
      "توسع الشركات الصغيرة والمتوسطة في التحول الرقمي وتنويع مصادر التوريد.",
      "الاستفادة من الذكاء الاصطناعي والبيانات لتحسين مطابقة الموردين وتوقع الطلب.",
      "تقديم حلول تمويل تجاري وشحن أكثر مرونة للأسواق الإقليمية.",
    ],
  },
  threats: {
    title: "التهديدات (Threats)",
    style: "border-amber-500/30 bg-amber-950/20 text-amber-300",
    points: [
      "المنافسة المتزايدة من منصات B2B وB2C الإقليمية والعالمية وسلاسل التوريد البديلة.",
      "تغيرات السياسات التجارية، الرسوم الجمركية، والقيود التنظيمية العابرة للحدود.",
      "ارتفاع تكاليف الشحن الدولي أو اضطرابات الممرات البحرية واللوجستية.",
    ],
  },
};

export default function SwotMatrixBlock() {
  const [filter, setFilter] = useState("all");

  const entries = Object.entries(SWOT_DATA).filter(
    ([key]) => filter === "all" || filter === key
  );

  return (
    <section className="border-b border-slate-800/70 bg-slate-950 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full bg-amber-400/10 px-4 py-1 text-xs font-bold text-amber-400">
          التحليل الاستراتيجي والنتائج
        </span>
        <h1 className="mt-4 text-3xl font-black text-white sm:text-5xl">
          تحليل SWOT والنتائج الختامية للبحث
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
          تقييم استراتيجي للعوامل الداخلية (نقاط القوة والضعف) والخارجية (الفرص والتهديدات) المرتبطة بالمنصة وتجارة B2B الرقمية.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              filter === "all"
                ? "bg-amber-400 text-slate-950"
                : "border border-slate-800 bg-slate-900 text-slate-300 hover:text-white"
            }`}
          >
            عرض الكل
          </button>
          {Object.entries(SWOT_DATA).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                filter === key
                  ? "bg-amber-400 text-slate-950"
                  : "border border-slate-800 bg-slate-900 text-slate-300 hover:text-white"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {entries.map(([key, block]) => (
            <article
              key={key}
              className={`rounded-2xl border p-6 ${block.style.split(" ").slice(0, 2).join(" ")}`}
            >
              <h2 className={`text-xl font-extrabold ${block.style.split(" ")[2]}`}>
                {block.title}
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-200 sm:text-base">
                {block.points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
