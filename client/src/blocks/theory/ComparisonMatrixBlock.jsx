import { useState } from "react";
import { motion } from "motion/react";
import { Layers, Scale, Sparkles } from "lucide-react";

const DIMENSIONS = [
  {
    id: "all",
    label: "جميع المعايير",
  },
  {
    id: "commerce",
    label: "الطبيعة التجارية والتسعير",
  },
  {
    id: "relationships",
    label: "العلاقات والقرارات",
  },
];

const MATRIX_ROWS = [
  {
    category: "commerce",
    criterion: "حجم الطلب والكميات",
    b2b: "كميات كبيرة وطلبات متكررة (Bulk / MOQ) أو عقود توريد دورية.",
    b2c: "وحدات فردية أو سلال مشتريات صغيرة موجهة للمستهلك النهائي.",
  },
  {
    category: "commerce",
    criterion: "آلية التسعير والتفاوض",
    b2b: "تسعير متدرج حسب الكمية، عروض أسعار (RFQ)، وتفاوض على شروط الشحن والدفع.",
    b2c: "أسعار معلنة ثابتة أو عروض ترويجية مباشرة مع إتمام فوري عبر السلة.",
  },
  {
    category: "commerce",
    criterion: "اللوجستيات وشروط التسليم",
    b2b: "اعتماد على Incoterms (مثل FOB وCIF وDDP)، حاويات، تخليص جمركي، وفحص جودة.",
    b2c: "شحن طرود أو توصيل ميل أخير مباشر إلى باب المستهلك مع سياسة إرجاع مبسطة.",
  },
  {
    category: "relationships",
    criterion: "دورة اتخاذ القرار",
    b2b: "أطول وأكثر تحليلاً؛ تشارك فيها إدارات المشتريات والمالية والجودة والعمليات.",
    b2c: "أقصر وأسرع؛ تعتمد غالباً على قرار فردي أو أسري مدفوع بالراحة والسعر.",
  },
  {
    category: "relationships",
    criterion: "طبيعة العلاقة والولاء",
    b2b: "شراكة طويلة الأمد مبنية على الموثوقية، التخصيص (OEM/ODM)، واستقرار الإمداد.",
    b2c: "علاقة معاملاتية أوسع نطاقاً تتأثر بالتجربة الرقمية وسرعة التوصيل والعلامة.",
  },
];

export default function ComparisonMatrixBlock() {
  const [filter, setFilter] = useState("all");

  const visibleRows =
    filter === "all" ? MATRIX_ROWS : MATRIX_ROWS.filter((r) => r.category === filter);

  return (
    <section className="border-b border-slate-800/80 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-extrabold text-amber-300">
              <Scale className="h-3.5 w-3.5" />
              مصفوفة المقارنة البنيوية
            </span>
            <h2 className="mt-3 text-2xl font-black text-white sm:text-4xl">
              الفروق الجوهرية بين أسواق B2B وB2C
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
              فهم الاختلافات الهيكلية بين التجارة بين الشركات والتجارة الموجهة للمستهلك يوضح لماذا تتطلب منصات B2B أدوات للتحقق والتفاوض والضمان المالي.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {DIMENSIONS.map((dim) => {
              const active = filter === dim.id;
              return (
                <button
                  key={dim.id}
                  type="button"
                  onClick={() => setFilter(dim.id)}
                  className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "bg-amber-400 text-slate-950"
                      : "border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  {dim.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60">
          <div className="grid grid-cols-1 border-b border-slate-800 bg-slate-900 px-6 py-4 text-xs font-black text-amber-300 md:grid-cols-12">
            <div className="md:col-span-3">المحور المقارن</div>
            <div className="mt-2 md:col-span-5 md:mt-0">تجارة الأعمال B2B</div>
            <div className="mt-2 md:col-span-4 md:mt-0">تجارة المستهلك B2C</div>
          </div>

          <div className="divide-y divide-slate-800/80">
            {visibleRows.map((row, idx) => (
              <motion.div
                key={row.criterion}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="grid grid-cols-1 gap-4 px-6 py-5 text-sm md:grid-cols-12"
              >
                <div className="flex items-start gap-2 font-extrabold text-white md:col-span-3">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{row.criterion}</span>
                </div>
                <div className="rounded-xl border border-amber-400/15 bg-amber-400/5 p-3.5 text-xs leading-6 text-slate-200 md:col-span-5 sm:text-sm">
                  {row.b2b}
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs leading-6 text-slate-300 md:col-span-4 sm:text-sm">
                  {row.b2c}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass-panel mt-6 flex items-start gap-3 rounded-2xl p-5 text-xs leading-7 text-slate-300 sm:text-sm">
          <Sparkles className="mt-1 h-5 w-5 shrink-0 text-amber-400" />
          <p>
            <strong className="text-white">خلاصة تحليلية:</strong> كلما ارتفعت قيمة الطلب وتعقيد المواصفات الفنية، زادت الحاجة إلى منصات تقلل تكاليف البحث والتفاوض وتوفر ضمانات تنفيذ موثقة قبل تحويل رأس المال.
          </p>
        </div>
      </div>
    </section>
  );
}
