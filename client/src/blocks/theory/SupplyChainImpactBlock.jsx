import { motion } from "motion/react";
import { Search, FileCheck2, Truck, BarChart2 } from "lucide-react";

const STAGES = [
  {
    step: "01",
    icon: Search,
    title: "اكتشاف الموردين ومقارنة العروض",
    traditional: "معارض تجارية محدودة، وسطاء متعددون، وصعوبة التحقق من القدرة الإنتاجية.",
    digital: "فهرسة رقمية للمصانع، تصفية حسب الطاقة الإنتاجية والشهادات، وطلب عروض سريع (RFQ).",
  },
  {
    step: "02",
    icon: FileCheck2,
    title: "التعاقد، الفحص، وحوكمة السداد",
    traditional: "اعتماد كبير على الثقة الشخصية أو شروط دفع جامدة مع صعوبة متابعة التنفيذ.",
    digital: "تقارير فحص وتدقيق، شروط دفع مرحلية محمية، وتوثيق رقمي للمواصفات والجداول.",
  },
  {
    step: "03",
    icon: Truck,
    title: "الشحن الدولي والتخليص اللوجستي",
    traditional: "تشتت التنسيق بين شركات النقل والوكلاء وصعوبة تتبع الشحنات عبر الحدود.",
    digital: "ربط الشحن البحري/الجوي والتخليص الجمركي وتتبع حالة الشحنة في منصة موحدة.",
  },
  {
    step: "04",
    icon: BarChart2,
    title: "المرونة وإدارة مخاطر الإمداد",
    traditional: "بطء الاستجابة عند تعطل مورد أو ارتفاع تكاليف الشحن المفاجئ.",
    digital: "تنويع مصادر التوريد بسرعة وتقدير التكلفة الواصلة والمخاطر قبل الالتزام المالي.",
  },
];

export default function SupplyChainImpactBlock() {
  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold text-amber-400">أثر التحول الرقمي</span>
          <h2 className="mt-2 text-2xl font-black text-white sm:text-4xl">
            كيف تعيد منصات B2B تشكيل حلقات سلسلة الإمداد؟
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            الانتقال من النمط التقليدي المجزأ إلى البنية الرقمية المتكاملة يرفع الشفافية ويقلل الاحتكاك التشغيلي عبر دورة الاستيراد الكاملة.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-panel rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-xl bg-amber-400/15 px-3 py-1 text-xs font-black text-amber-300">
                    المرحلة {stage.step}
                  </span>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-2.5 text-amber-400">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-white">{stage.title}</h3>

                <div className="mt-4 space-y-3 text-xs leading-6 sm:text-sm">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-slate-400">
                    <span className="block font-bold text-slate-300">النموذج التقليدي:</span>
                    {stage.traditional}
                  </div>
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 text-slate-200">
                    <span className="block font-bold text-emerald-300">مع السوق الرقمي B2B:</span>
                    {stage.digital}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
