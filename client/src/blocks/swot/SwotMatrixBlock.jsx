import { useState } from "react";
import { motion } from "motion/react";
import { Shield, AlertCircle, TrendingUp, Flame, Filter } from "lucide-react";

const QUADRANTS = [
  {
    id: "strengths",
    title: "نقاط القوة (Strengths)",
    tag: "بيئة داخلية إيجابية",
    icon: Shield,
    accent: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300",
    items: [
      {
        text: "تأثير الشبكة (Network Effect) الهائل الذي يربط ملايين المصانع والمشترين في أكثر من 190 دولة.",
        weight: 9.5,
      },
      {
        text: "منظومة ثقة متكاملة تشمل التحقق الميداني وضمان التجارة (Trade Assurance) وفحص الجودة.",
        weight: 9.2,
      },
      {
        text: "تكامل البيانات والخدمات اللوجستية والمالية تحت مظلة رقمية واحدة تقلل تكلفة البحث والتفاوض.",
        weight: 8.8,
      },
    ],
  },
  {
    id: "weaknesses",
    title: "نقاط الضعف (Weaknesses)",
    tag: "بيئة داخلية تحتاج تحسيناً",
    icon: AlertCircle,
    accent: "border-amber-500/30 bg-amber-500/5 text-amber-300",
    items: [
      {
        text: "تفاوت مستويات الجودة والالتزام بين الموردين، مما يتطلب من المشتري فحصاً وعناية واجبة مستمرة.",
        weight: 8.1,
      },
      {
        text: "تعقيد واجهة العروض وكثرة الوسطاء التجاريين إلى جانب المصانع المباشرة لبعض المنتجات.",
        weight: 7.4,
      },
      {
        text: "الحاجة إلى خبرة مسبقة لدى المستورد في شروط التجارة الدولية (Incoterms) والجمارك لتفادي التكاليف الخفية.",
        weight: 7.6,
      },
    ],
  },
  {
    id: "opportunities",
    title: "الفرص (Opportunities)",
    tag: "بيئة خارجية داعمة",
    icon: TrendingUp,
    accent: "border-sky-500/30 bg-sky-500/5 text-sky-300",
    items: [
      {
        text: "توظيف الذكاء الاصطناعي التوليدي والتحليلي في مطابقة المواصفات الفنية والترجمة الفورية والتفاوض.",
        weight: 9.4,
      },
      {
        text: "توسع المنشآت الصغيرة والمتوسطة عالمياً في الاعتماد على التوريد الرقمي المباشر لتقليص الحلقات الوسيطة.",
        weight: 8.9,
      },
      {
        text: "تطوير حلول سلاسل الإمداد الخضراء وتتبع البصمة الكربونية والامتثال البيئي للمصانع.",
        weight: 8.0,
      },
    ],
  },
  {
    id: "threats",
    title: "التهديدات (Threats)",
    tag: "بيئة خارجية ضاغطة",
    icon: Flame,
    accent: "border-rose-500/30 bg-rose-500/5 text-rose-300",
    items: [
      {
        text: "التوترات الجيوسياسية والرسوم الجمركية والقيود التجارية التي ترفع تكلفة الاستيراد وتعيد تشكيل مسارات الشحن.",
        weight: 9.1,
      },
      {
        text: "تذبذب أسعار الشحن البحري واضطرابات الموانئ وسلاسل الإمداد العالمية.",
        weight: 8.6,
      },
      {
        text: "تصاعد المنافسة من المنصات الإقليمية المتخصصة والمصانع التي تبيع مباشرة عبر قنواتها الخاصة.",
        weight: 7.8,
      },
    ],
  },
];

export default function SwotMatrixBlock() {
  const [selectedQuadrant, setSelectedQuadrant] = useState("all");

  const visibleQuadrants =
    selectedQuadrant === "all"
      ? QUADRANTS
      : QUADRANTS.filter((q) => q.id === selectedQuadrant);

  return (
    <section className="border-b border-slate-800/80 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-extrabold text-amber-300">
              <Filter className="h-3.5 w-3.5" />
              التقييم الاستراتيجي الموزون
            </span>
            <h1 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              مصفوفة التحليل الاستراتيجي (SWOT) لمنظومة علي بابا B2B
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300">
              تقييم العوامل الداخلية والخارجية المؤثرة في كفاءة الأسواق الرقمية B2B وقدرتها على دعم مرونة سلاسل الإمداد الدولية.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedQuadrant("all")}
              className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                selectedQuadrant === "all"
                  ? "bg-amber-400 text-slate-950"
                  : "border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800"
              }`}
            >
              عرض الكل (4)
            </button>
            {QUADRANTS.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setSelectedQuadrant(q.id)}
                className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  selectedQuadrant === q.id
                    ? "bg-amber-400 text-slate-950"
                    : "border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800"
                }`}
              >
                {q.title.split("(")[0].trim()}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleQuadrants.map((quad, idx) => {
            const Icon = quad.icon;
            return (
              <motion.div
                key={quad.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="glass-panel rounded-3xl p-6"
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className={`rounded-xl border p-2.5 ${quad.accent}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-extrabold text-white">{quad.title}</h2>
                      <span className="text-xs text-slate-400">{quad.tag}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-3.5">
                  {quad.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4"
                    >
                      <p className="text-xs leading-6 text-slate-200 sm:text-sm">{item.text}</p>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-amber-400"
                            style={{ width: `${item.weight * 10}%` }}
                          />
                        </div>
                        <span dir="ltr" className="text-[11px] font-black text-amber-300">
                          {item.weight}/10
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
