import { useState } from "react";

const DIMENSIONS = [
  {
    id: "all",
    label: "جميع المعايير",
    b2b: "قرارات مؤسسية مبنية على العائد، الكميات الكبيرة، والعقود الممتدة.",
    b2c: "قرارات فردية سريعة تتأثر بالعاطفة، السعر المباشر، والعروض اللحظية.",
    supplyImpact: "تحتاج B2B إلى جدولة دفعات، مواصفات فنية دقيقة، وتوثيق جمركي ولوجستي.",
  },
  {
    id: "volume",
    label: "حجم الطلب والتسعير",
    b2b: "طلبيات بالجملة (MOQ)، أسعار تفاوضية متدرجة حسب الكمية وشروط الدفع.",
    b2c: "وحدات فردية أو سلة مشتريات صغيرة بأسعار معلنة وثابتة غالباً.",
    supplyImpact: "ارتفاع تكلفة الخطأ في B2B بسبب كبر حجم الشحنة وتعدد الحلقات اللوجستية.",
  },
  {
    id: "trust",
    label: "الثقة والعلاقات",
    b2b: "علاقة طويلة الأمد تتطلب فحص المصانع، شهادات الجودة، وضمانات العقود.",
    b2c: "ثقة مبنية على التقييمات السريعة، سياسة الاسترجاع، وسهولة الدفع الإلكتروني.",
    supplyImpact: "المنصات الرقمية لـ B2B تقلص فجوة الثقة عبر التحقق المسبق وضمان المدفوعات.",
  },
  {
    id: "cycle",
    label: "دورة الشراء والقرار",
    b2b: "تمر بمراحل متعددة: تحديد الحاجة، طلب عروض (RFQ)، التفاوض، والاعتماد المالي.",
    b2c: "دورة قصيرة جداً قد تنتهي خلال دقائق من تصفح المنتج والدفع الفوري.",
    supplyImpact: "أتمتة طلبات التسعير والعقود الرقمية تسرّع سلاسل الإمداد العابرة للحدود.",
  },
];

export default function ComparisonMatrixBlock() {
  const [selectedId, setSelectedId] = useState("all");
  const activeDim = DIMENSIONS.find((d) => d.id === selectedId) || DIMENSIONS[0];

  return (
    <section className="border-b border-slate-800/70 bg-slate-950 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-amber-400/10 px-4 py-1 text-xs font-bold text-amber-400">
            الإطار النظري
          </span>
          <h1 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            أسواق B2B vs B2C: الفروقات الجوهرية في التجارة وسلاسل الإمداد
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            فهم الفرق بين البيع للشركات (Business-to-Business) والبيع للمستهلك النهائي (Business-to-Consumer) هو الأساس لفهم كيف تعيد منصات مثل Alibaba.com تنظيم سلاسل الإمداد الدولية.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {DIMENSIONS.map((dim) => {
            const active = dim.id === selectedId;
            return (
              <button
                key={dim.id}
                type="button"
                onClick={() => setSelectedId(dim.id)}
                className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  active
                    ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20"
                    : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-white"
                }`}
              >
                {dim.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-amber-400/30 bg-slate-900/80 p-7">
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-amber-400/15 px-3 py-1 text-xs font-extrabold text-amber-300">
                سوق الشركات (B2B)
              </span>
              <span className="text-xs font-semibold text-slate-400">{activeDim.label}</span>
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-white">المشتري المؤسسي والتجاري</h2>
            <p className="mt-4 text-base leading-8 text-slate-200">{activeDim.b2b}</p>
          </div>

          <div className="rounded-2xl border border-sky-400/30 bg-slate-900/80 p-7">
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-sky-400/15 px-3 py-1 text-xs font-extrabold text-sky-300">
                سوق المستهلكين (B2C)
              </span>
              <span className="text-xs font-semibold text-slate-400">{activeDim.label}</span>
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-white">المستهلك النهائي (الأفراد)</h2>
            <p className="mt-4 text-base leading-8 text-slate-200">{activeDim.b2c}</p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-950/20 p-6">
          <h3 className="text-base font-extrabold text-emerald-300 sm:text-lg">
            الأثر المباشر على سلاسل الإمداد والتجارة الدولية:
          </h3>
          <p className="mt-2 text-sm leading-7 text-slate-200 sm:text-base">
            {activeDim.supplyImpact}
          </p>
        </div>
      </div>
    </section>
  );
}
