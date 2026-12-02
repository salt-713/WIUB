import { motion } from "motion/react";
import { AlertTriangle, Target, Layers } from "lucide-react";

const PILLARS = [
  {
    icon: AlertTriangle,
    tag: "الإشكالية البحثية",
    title: "تعقيد الاستيراد الدولي وعدم تماثل المعلومات",
    description:
      "تواجه المنشآت الصغيرة والمتوسطة تحديات جوهرية عند البحث عن موردين دوليين موثوقين، وضبط الجودة قبل الشحن، وتقليل مخاطر السداد والجمارك.",
    accent: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  },
  {
    icon: Layers,
    tag: "دور منصة B2B",
    title: "رقمنة الربط وتوحيد الثقة وسلاسل الإمداد",
    description:
      "تعمل أسواق B2B الرقمية مثل علي بابا كبنية تحتية متكاملة تجمع بين اكتشاف الموردين، والتحقق من أهليتهم، وتأمين المدفوعات والخدمات اللوجستية.",
    accent: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  },
  {
    icon: Target,
    tag: "هدف الدراسة",
    title: "ربط النظرية الاقتصادية بالتطبيق الكمي",
    description:
      "تحليل الفروق البنيوية بين B2B وB2C، وتفكيك نموذج أعمال علي بابا، ثم اختبار القرارات التعاقدية عبر محرك محاكاة مالي ومخاطر تفاعلي.",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
];

export default function ProblemGoalBlock() {
  return (
    <section className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold tracking-wide text-amber-400">
            إطار المشكلة والأهداف
          </span>
          <h2 className="mt-2 text-2xl font-black text-white sm:text-4xl">
            لماذا تتحول الأسواق الرقمية B2B إلى محور سلاسل الإمداد؟
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.tag}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: idx * 0.1, duration: 0.45 }}
                whileHover={{ y: -5 }}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full border px-3 py-1 text-xs font-extrabold ${pillar.accent}`}>
                      {pillar.tag}
                    </span>
                    <Icon className="h-5 w-5 text-slate-400" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-white">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{pillar.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
