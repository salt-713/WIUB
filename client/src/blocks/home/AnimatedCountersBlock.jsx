import { useEffect, useRef, useState } from "react";

const MARKET_STATS = [
  {
    id: "countries",
    target: 200,
    prefix: "+",
    suffix: "",
    title: "+200 دولة ومنطقة",
    description: "نطاق الانتشار الجغرافي للمشترين والموردين على المنصة.",
    accent: "from-amber-400/20 to-amber-500/5 border-amber-400/30 text-amber-300",
  },
  {
    id: "buyers",
    target: 40,
    prefix: "+",
    suffix: " مليون",
    title: "+40 مليون مشترٍ نشط",
    description: "من الشركات وتجار الجملة حول العالم.",
    accent: "from-sky-400/20 to-sky-500/5 border-sky-400/30 text-sky-300",
  },
  {
    id: "suppliers",
    target: 200,
    prefix: "+",
    suffix: " ألف",
    title: "+200 ألف مورد ومصنع",
    description: "مسجلين وموثقين في مختلف القطاعات الصناعية.",
    accent: "from-emerald-400/20 to-emerald-500/5 border-emerald-400/30 text-emerald-300",
  },
  {
    id: "categories",
    target: 5900,
    prefix: "",
    suffix: "",
    title: "أكثر من 5,900 فئة منتجات",
    description: "تغطي المواد الخام، الآلات، والسلع تامة الصنع.",
    accent: "from-purple-400/20 to-purple-500/5 border-purple-400/30 text-purple-300",
  },
];

function CounterCard({ stat, shouldAnimate }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;
    let frameId;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * stat.target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, stat.target]);

  const formattedNumber = value.toLocaleString("en-US");

  return (
    <div
      className={`rounded-2xl border bg-gradient-to-b p-6 text-center transition hover:-translate-y-1 ${stat.accent}`}
    >
      <div className="text-3xl font-black tracking-tight text-white sm:text-4xl">
        {stat.prefix}
        {formattedNumber}
        {stat.suffix}
      </div>
      <h3 className="mt-3 text-base font-extrabold text-white sm:text-lg">
        {stat.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        {stat.description}
      </p>
    </div>
  );
}

export default function AnimatedCountersBlock() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-b border-slate-800/70 bg-slate-900/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            أرقام وحقائق عن سوق علي بابا
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            مؤشرات الحجم والانتشار العالمي لمنصة التجارة الإلكترونية بين الشركات
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MARKET_STATS.map((stat) => (
            <CounterCard key={stat.id} stat={stat} shouldAnimate={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
