import { motion } from "motion/react";
import { ArrowUpLeft, BookOpen, Building2, Calculator, Compass } from "lucide-react";

const MODULES = [
  {
    id: "theory",
    icon: BookOpen,
    title: "الإطار النظري: B2B مقابل B2C",
    desc: "مقارنة شاملة لحجم الصفقات، دورات التفاوض، العلاقات التعاقدية، وأثر التحول الرقمي على سلاسل الإمداد.",
    badge: "الفصل الأول",
  },
  {
    id: "alibaba",
    icon: Building2,
    title: "دراسة حالة نموذج عمل علي بابا",
    desc: "تحليل مصادر الإيرادات، آليات الثقة والتحقق من الموردين، وضمان التجارة والخدمات اللوجستية العابرة للحدود.",
    badge: "الفصل الثاني",
  },
  {
    id: "simulator",
    icon: Calculator,
    title: "محرك المحاكاة والذكاء المالي",
    desc: "حساب التكلفة الواصلة (Landed Cost) واختبار مخاطر الاستيراد وIncoterms مع حفظ النتائج في MongoDB.",
    badge: "التطبيق التفاعلي",
  },
  {
    id: "swot",
    icon: Compass,
    title: "التحليل الاستراتيجي (SWOT) والمراجع",
    desc: "مصفوفة نقاط القوة والضعف والفرص والتهديدات مع المصادر العلمية ونموذج تسجيل ملاحظات لجنة المناقشة.",
    badge: "الخلاصة والتقييم",
  },
];

export default function NavigationCardsBlock({ onNavigate }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-amber-400">خريطة المنصة البحثية</span>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-4xl">
              انتقل مباشرة إلى محاور البحث والتطبيق
            </h2>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {MODULES.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <motion.button
                key={mod.id}
                type="button"
                onClick={() => {
                  onNavigate(mod.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                whileHover={{ y: -4, borderColor: "rgba(251, 191, 36, 0.55)" }}
                whileTap={{ scale: 0.99 }}
                className="glass-panel group flex cursor-pointer flex-col justify-between rounded-2xl p-6 text-right transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-lg bg-amber-400/10 px-3 py-1 text-xs font-extrabold text-amber-300">
                      {mod.badge}
                    </span>
                    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-2.5 text-amber-400 transition group-hover:border-amber-400/40">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-5 text-xl font-extrabold text-white group-hover:text-amber-300 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-300">{mod.desc}</p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-xs font-extrabold text-amber-400">
                  <span>فتح القسم</span>
                  <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
