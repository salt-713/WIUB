import { useState } from "react";

const REVENUE_ITEMS = [
  {
    id: "membership",
    title: "العضويات والاشتراكات (Gold Supplier)",
    share: "ركيزة أساسية",
    summary:
      "رسوم اشتراك سنوية تدفعها المصانع والموردون للحصول على ظهور متقدم، ميزات تسويقية، وإشارات توثيق ضمن نتائج البحث.",
    valueForUser: "تمنح المشتري وضوحاً حول الموردين الجادين المستثمرين في حضورهم الرقمي.",
  },
  {
    id: "ads",
    title: "الإعلانات والظهور المدفوع (P4P / Sponsored)",
    share: "نمو مستمر",
    summary:
      "نماذج تسويق رقمي تعتمد على الظهور المستهدف للكلمات المفتاحية والمنتجات أمام المشترين ذوي نية الشراء الفورية.",
    valueForUser: "تسرّع مطابقة طلبات المشترين مع الموردين القادرين على تلبية المواصفات المطلوبة.",
  },
  {
    id: "services",
    title: "الخدمات التجارية واللوجستية والتمويلية",
    share: "قيمة مضافة",
    summary:
      "خدمات الشحن والتخليص، فحص الجودة، وحلول تسهيل المدفوعات التي تحوّل المنصة من مجرد دليل موردين إلى منظومة متكاملة.",
    valueForUser: "تخفف الأعباء التشغيلية عن الشركات الصغيرة والمتوسطة أثناء الاستيراد الدولي.",
  },
];

export default function RevenueStreamsBlock() {
  const [activeId, setActiveId] = useState(REVENUE_ITEMS[0].id);
  const current = REVENUE_ITEMS.find((r) => r.id === activeId) || REVENUE_ITEMS[0];

  return (
    <section className="border-b border-slate-800/70 bg-slate-950 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-amber-400/10 px-4 py-1 text-xs font-bold text-amber-400">
            دراسة الحالة
          </span>
          <h1 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            تشريح نموذج عمل علي بابا (Alibaba.com)
          </h1>
          <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
            يعتمد نموذج عمل Alibaba على الربط بين الموردين والمشترين عبر منصة رقمية متعددة الأطراف، مع بناء منظومة ثقة وخدمات تقلل مخاطر التجارة العابرة للحدود.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {REVENUE_ITEMS.map((item) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full cursor-pointer rounded-2xl border p-5 text-right transition ${
                    selected
                      ? "border-amber-400 bg-slate-900 shadow-md shadow-amber-400/10"
                      : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-extrabold text-white">{item.title}</span>
                    <span className="rounded-md bg-amber-400/15 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                      {item.share}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-7 lg:col-span-7">
            <span className="text-xs font-bold text-amber-400">تفاصيل مصدر الإيراد</span>
            <h2 className="mt-2 text-2xl font-extrabold text-white">{current.title}</h2>
            <p className="mt-4 text-base leading-8 text-slate-200">{current.summary}</p>
            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-xs font-bold text-emerald-400">الأثر على طرفي الصفقة:</p>
              <p className="mt-1.5 text-sm leading-7 text-slate-300">{current.valueForUser}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
