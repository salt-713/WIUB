import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

const STATS = [
  { target: 190, prefix: "+", suffix: "", label: "دولة ومنطقة متصلة بشبكة التوريد" },
  { target: 40, prefix: "+", suffix: "", label: "قطاعاً صناعياً وتجارياً رئيسياً" },
  { target: 47, prefix: "", suffix: "M+", label: "مشترٍ ومستورد نشط عبر المنصة" },
  { target: 35, prefix: "-", suffix: "%", label: "خفض محتمل في تكلفة البحث عن موردين" },
];

function AnimatedNumber({ target, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame;
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref} dir="ltr" className="inline-block">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export default function AnimatedCountersBlock() {
  return (
    <section className="border-b border-slate-800/80 bg-slate-900/40 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.45 }}
              whileHover={{ y: -4, borderColor: "rgba(251, 191, 36, 0.5)" }}
              className="glass-panel rounded-2xl p-6 text-center transition-colors"
            >
              <div className="text-3xl font-black text-amber-400 sm:text-4xl">
                <AnimatedNumber target={stat.target} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-xs font-bold leading-6 text-slate-300 sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
