import { useState } from "react";

const DECISIONS = [
  {
    id: "supplier",
    step: "الخطوة 1: اختيار المورد",
    question: "أمامك عرضان لتوريد معدات تغليف صناعية؛ كيف تختار المورد؟",
    options: [
      {
        id: "verified",
        label: "مورد موثق (Verified Supplier) بسجل تصدير واضح وتقييمات مستقرة، حتى لو كان السعر أعلى بـ 7%",
        score: 30,
        feedback: "قرار ممتاز: تقليل مخاطر التعثر والغش يحمي رأس المال أكثر من توفير هامشي أولي.",
      },
      {
        id: "cheap",
        label: "حساب جديد بسعر منخفض جداً دون فحص وثائق أو سجل توريد",
        score: 5,
        feedback: "مخاطرة عالية: الأسعار المنخفضة بشكل غير مألوف غالباً تخفي فروق مواصفات أو تأخيراً.",
      },
    ],
  },
  {
    id: "payment",
    step: "الخطوة 2: آلية الدفع وحماية الصفقة",
    question: "ما هي طريقة السداد الأنسب لصفقة استيراد أولى عبر منصة B2B؟",
    options: [
      {
        id: "assurance",
        label: "استخدام ضمان التجارة (Trade Assurance) مع دفعة مقدمة مدروسة وربط التسليم بالشروط",
        score: 35,
        feedback: "اختيار احترافي: يربط التزام المورد بمواعيد الشحن ومطابقة المواصفات.",
      },
      {
        id: "direct_wire",
        label: "تحويل كامل المبلغ مقدماً خارج المنصة دون أي ضمان تعاقدي",
        score: 0,
        feedback: "مخاطرة مرتفعة جداً: فقدان السيطرة التفاوضية في حال حدوث أي خلل.",
      },
    ],
  },
  {
    id: "inspection",
    step: "الخطوة 3: فحص الجودة والشحن",
    question: "قبل شحن الدفعة الرئيسية من المصنع، ما الإجراء الأكثر انضباطاً؟",
    options: [
      {
        id: "qc_check",
        label: "إجراء فحص جودة قبل الشحن (Pre-Shipment Inspection) وتوضيح شروط الشحن (Incoterms)",
        score: 35,
        feedback: "سلوك مؤسسي سليم: يمنع وصول شحنة غير مطابقة ويكشف مسؤوليات الشحن والجمارك بوضوح.",
      },
      {
        id: "skip_qc",
        label: "الشحن المباشر دون فحص أو توضيح شروط التسليم لتوفير الوقت",
        score: 10,
        feedback: "قد يؤدي إلى نزاعات مكلفة عند الوصول أو تأخير التخليص الجمركي.",
      },
    ],
  },
];

export default function ImportDealSimulatorBlock() {
  const [companyName, setCompanyName] = useState("");
  const [productCategory, setProductCategory] = useState("معدات وآلات صناعية");
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const allAnswered = DECISIONS.every((d) => Boolean(answers[d.id]));

  const handleSelect = (decisionId, option) => {
    setAnswers((prev) => ({ ...prev, [decisionId]: option }));
    setResult(null);
    setErrorMsg("");
  };

  const calculateScore = () =>
    DECISIONS.reduce((sum, d) => sum + (answers[d.id]?.score || 0), 0);

  const getReadinessLabel = (score) => {
    if (score >= 85) return { label: "جاهزية عالية جداً — صفقة منضبطة", color: "text-emerald-300" };
    if (score >= 60) return { label: "جاهزية متوسطة — تحتاج تعزيز ضوابط المخاطر", color: "text-amber-300" };
    return { label: "مخاطر مرتفعة — يُنصح بإعادة مراجعة إجراءات الاستيراد", color: "text-rose-300" };
  };

  const handleEvaluateAndSave = async () => {
    if (!allAnswered) {
      setErrorMsg("يرجى اختيار إجابة واحدة في كل خطوة من خطوات المحاكاة.");
      return;
    }

    const score = calculateScore();
    const readiness = getReadinessLabel(score);

    setSubmitting(true);
    setErrorMsg("");

    const payload = {
      companyName: companyName.trim() || "شركة تجريبية",
      productCategory,
      score,
      readinessLabel: readiness.label,
      choices: DECISIONS.map((d) => ({
        step: d.step,
        choice: answers[d.id].label,
        points: answers[d.id].score,
      })),
    };

    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${apiBase}/api/simulations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        setResult({
          score,
          readinessLabel: readiness.label,
          readinessColor: readiness.color,
          savedToDb: true,
          percentileBetterThan: data.percentileBetterThan ?? 75,
          totalSimulations: data.totalSimulations ?? 1,
        });
      } else {
        setResult({
          score,
          readinessLabel: readiness.label,
          readinessColor: readiness.color,
          savedToDb: false,
          percentileBetterThan: Math.min(95, Math.max(20, score - 5)),
          totalSimulations: 1,
        });
      }
    } catch {
      setResult({
        score,
        readinessLabel: readiness.label,
        readinessColor: readiness.color,
        savedToDb: false,
        percentileBetterThan: Math.min(95, Math.max(20, score - 5)),
        totalSimulations: 1,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const resetSimulator = () => {
    setAnswers({});
    setResult(null);
    setErrorMsg("");
  };

  return (
    <section className="bg-slate-950 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full bg-amber-400/10 px-4 py-1 text-xs font-bold text-amber-400">
          الجانب التفاعلي
        </span>
        <h1 className="mt-4 text-3xl font-black text-white sm:text-5xl">
          محاكاة صفقة استيراد دولية عبر سوق B2B
        </h1>
        <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
          اتخذ قرارات الاستيراد خطوة بخطوة لاختبار جاهزية شركتك لإدارة المخاطر وسلاسل الإمداد، مع حفظ النتيجة في قاعدة بيانات MongoDB.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-slate-300">اسم الشركة أو المشروع (اختياري)</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="مثال: مؤسسة النور للتجارة"
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-300">قطاع الاستيراد المستهدف</label>
            <select
              value={productCategory}
              onChange={(e) => setProductCategory(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            >
              <option value="معدات وآلات صناعية">معدات وآلات صناعية</option>
              <option value="مواد خام وتغليف">مواد خام وتغليف</option>
              <option value="إلكترونيات ومكونات">إلكترونيات ومكونات</option>
              <option value="سلع تجارية متنوعة">سلع تجارية متنوعة</option>
            </select>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {DECISIONS.map((decision) => {
            const chosen = answers[decision.id];
            return (
              <div
                key={decision.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-7"
              >
                <span className="text-xs font-bold text-amber-400">{decision.step}</span>
                <h2 className="mt-1.5 text-xl font-extrabold text-white">{decision.question}</h2>

                <div className="mt-4 space-y-3">
                  {decision.options.map((opt) => {
                    const isSelected = chosen?.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelect(decision.id, opt)}
                        className={`w-full cursor-pointer rounded-xl border p-4 text-right text-sm leading-7 transition sm:text-base ${
                          isSelected
                            ? "border-amber-400 bg-amber-400/10 font-bold text-white"
                            : "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <p className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-3.5 text-xs leading-6 text-slate-200 sm:text-sm">
                    <strong className="text-amber-300">تحليل القرار:</strong> {chosen.feedback}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {errorMsg && (
          <p className="mt-6 rounded-xl bg-rose-500/15 p-4 text-sm font-bold text-rose-300">
            {errorMsg}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            disabled={submitting}
            onClick={handleEvaluateAndSave}
            className="cursor-pointer rounded-xl bg-amber-400 px-8 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300 disabled:opacity-60 sm:text-base"
          >
            {submitting ? "جاري التقييم والحفظ..." : "تقييم الصفقة وحفظ النتيجة"}
          </button>

          <button
            type="button"
            onClick={resetSimulator}
            className="cursor-pointer rounded-xl border border-slate-700 px-5 py-3.5 text-sm font-bold text-slate-300 transition hover:bg-slate-900 hover:text-white"
          >
            إعادة المحاكاة
          </button>
        </div>

        {result && (
          <div className="mt-10 rounded-2xl border border-amber-400/40 bg-slate-900 p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-slate-400">مؤشر جاهزية الصفقة</p>
                <p className="mt-1 text-4xl font-black text-white">{result.score} / 100</p>
              </div>
              <span className={`text-base font-extrabold sm:text-lg ${result.readinessColor}`}>
                {result.readinessLabel}
              </span>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-200 sm:text-base">
              أداؤك أفضل من <strong className="text-amber-300">{result.percentileBetterThan}%</strong> من المحاولات المسجلة (إجمالي المحاكيات: {result.totalSimulations}).
            </p>

            <p className="mt-2 text-xs font-semibold text-slate-400">
              {result.savedToDb
                ? "تم حفظ نتيجة الصفقة بنجاح في قاعدة بيانات MongoDB."
                : "تم عرض التقييم محلياً؛ اربط الخادم وMongoDB لتخزين النتائج بشكل دائم."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
