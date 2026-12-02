import { motion } from "motion/react";
import { ArrowLeft, Cpu, ShieldCheck, TrendingUp } from "lucide-react";

export default function HeroBlock({ onNavigate }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/80 py-16 sm:py-24">
      <div className="pointer-events-none absolute -top-32 right-1/4 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-extrabold text-amber-300">
              <Cpu className="h-4 w-4" />
              منصة بحثية وتفاعلية — إدارة الأعمال والتجارة الدولية
            </span>

            <h1 className="mt-6 text-3xl leading-tight font-black text-white sm:text-5xl lg:text-6xl">
              دور الأسواق الرقمية{" "}
              <span className="bg-gradient-to-l from-amber-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                B2B
              </span>{" "}
              في تطوير سلاسل الإمداد العالمية
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              تحليل معمق لنموذج عمل <strong className="text-white">Alibaba.com</strong>، مدعوم بمحرك محاكاة مالي لقياس التكلفة الواصلة (Landed Cost)، اختبار سيناريوهات التعطل اللوجستي، وتقييم جاهزية الصفقات الدولية.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => onNavigate("simulator")}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-amber-400 px-7 py-3.5 text-sm font-black text-slate-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300 sm:text-base"
              >
                تشغيل محرك محاكاة الصفقات
                <ArrowLeft className="h-4 w-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => onNavigate("alibaba")}
                className="cursor-pointer rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-bold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 sm:text-base"
              >
                استكشاف دراسة حالة علي بابا
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="text-xs font-extrabold text-amber-400">
                  معمارية الثقة وتقليل المخاطر
                </span>
                <span className="rounded-md bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                  Trade Assurance Engine
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {[
                  {
                    icon: ShieldCheck,
                    title: "التحقق المؤسسي من الموردين (Verified)",
                    desc: "تقليص عدم تماثل المعلومات عبر التدقيق الميداني وشهادات الجودة المعتمدة.",
                    metric: "تقليل مخاطر التعثر",
                  },
                  {
                    icon: TrendingUp,
                    title: "حماية الدفعات والضمان التعاقدي (Escrow)",
                    desc: "ربط تحرير المستحقات المالية بمطابقة الفحص المسبق للشحن والجدول الزمني.",
                    metric: "حوكمة الصفقة",
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ x: -4 }}
                      className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="rounded-lg bg-amber-400/10 p-2 text-amber-400">
                            <Icon className="h-5 w-5" />
                          </div>
                          <h3 className="text-sm font-extrabold text-white">{item.title}</h3>
                        </div>
                        <span className="shrink-0 rounded-full bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                          {item.metric}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-6 text-slate-400">{item.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
