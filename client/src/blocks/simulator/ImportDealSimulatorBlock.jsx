import { useState, useMemo, useEffect } from "react";
import { motion } from "motion/react";
import {
  Calculator,
  ShieldAlert,
  CheckCircle2,
  TrendingDown,
  Ship,
  RefreshCw,
  Award,
  BarChart3,
  Activity,
} from "lucide-react";

const INCOTERMS = [
  {
    code: "EXW",
    name: "EXW (تسليم أرض المصنع)",
    freightRate: 0.14,
    buyerRiskWeight: 22,
    transitDays: 34,
    note: "أقصى مسؤولية على المستورد: تتحمل النقل الداخلي والتصدير والشحن البحري والتأمين.",
  },
  {
    code: "FOB",
    name: "FOB (تسليم ظهر السفينة)",
    freightRate: 0.09,
    buyerRiskWeight: 12,
    transitDays: 29,
    note: "توازن عملي: المورد يغطي التخليص والتوصيل للميناء، وأنت تتحكم بالشحن الدولي.",
  },
  {
    code: "CIF",
    name: "CIF (التكلفة والتأمين والشحن)",
    freightRate: 0.04,
    buyerRiskWeight: 15,
    transitDays: 31,
    note: "المورد يرتب الشحن والتأمين لميناء الوصول، مع احتمالية هوامش شحن غير شفافة.",
  },
  {
    code: "DDP",
    name: "DDP (التسليم خالص الرسوم)",
    freightRate: 0.02,
    buyerRiskWeight: 8,
    transitDays: 27,
    note: "أقل عبء لوجستي على المشتري، لكنه يتطلب مورداً موثوقاً لتجنب تعثر الجمارك.",
  },
];

const SUPPLIER_TIERS = [
  {
    id: "verified_gold",
    label: "مورد موثق ميدانياً (Verified Pro + تقارير فحص)",
    pricePremium: 0.06,
    defectProb: 0.02,
    score: 35,
  },
  {
    id: "gold_standard",
    label: "مورد ذهبي (Gold Supplier) بسجل 3+ سنوات",
    pricePremium: 0.02,
    defectProb: 0.07,
    score: 24,
  },
  {
    id: "unverified_cheap",
    label: "حساب جديد غير موثق (أقل سعر في السوق)",
    pricePremium: 0.0,
    defectProb: 0.24,
    score: 5,
  },
];

const PAYMENT_MODES = [
  {
    id: "trade_assurance",
    label: "ضمان التجارة (Trade Assurance — دفعات مرحلية محمية)",
    feeRate: 0.02,
    defaultLossFactor: 0.03,
    score: 35,
  },
  {
    id: "lc_bank",
    label: "اعتماد مستندي بنكي (Letter of Credit - L/C)",
    feeRate: 0.035,
    defaultLossFactor: 0.02,
    score: 33,
  },
  {
    id: "tt_advance",
    label: "تحويل بنكي مباشر 100% مقدماً خارج المنصة",
    feeRate: 0.005,
    defaultLossFactor: 0.45,
    score: 0,
  },
];

const QC_LEVELS = [
  {
    id: "psi_lab",
    label: "فحص جودة قبل الشحن (PSI) + اختبار عينات مخبري",
    costFlat: 450,
    mitigation: 0.85,
    score: 30,
  },
  {
    id: "online_video",
    label: "مراجعة فيديو مباشر قبل التعبئة فقط",
    costFlat: 0,
    mitigation: 0.35,
    score: 14,
  },
  {
    id: "none",
    label: "بدون فحص جودة (الاعتماد على صور الكتالوج)",
    costFlat: 0,
    mitigation: 0.0,
    score: 0,
  },
];

function formatUsd(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(amount || 0));
}

export default function ImportDealSimulatorBlock() {
  const [companyName, setCompanyName] = useState("");
  const [productCategory, setProductCategory] = useState("معدات وآلات صناعية");
  const [dealValue, setDealValue] = useState(50000);
  const [incotermCode, setIncotermCode] = useState("FOB");
  const [supplierId, setSupplierId] = useState("verified_gold");
  const [paymentId, setPaymentId] = useState("trade_assurance");
  const [qcId, setQcId] = useState("psi_lab");
  const [disruptionShock, setDisruptionShock] = useState(35);

  const [submitting, setSubmitting] = useState(false);
  const [savedRecord, setSavedRecord] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");
  const [benchmark, setBenchmark] = useState({
    totalSimulations: 0,
    averageScore: 0,
    latest: [],
  });

  const loadBenchmark = async () => {
    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${apiBase}/api/simulations/summary`);
      if (res.ok) {
        const data = await res.json();
        setBenchmark({
          totalSimulations: data.totalSimulations ?? 0,
          averageScore: data.averageScore ?? 0,
          latest: Array.isArray(data.latest) ? data.latest : [],
        });
      }
    } catch {
      // Keep default state when offline or before backend is connected
    }
  };

  useEffect(() => {
    loadBenchmark();
  }, []);

  const model = useMemo(() => {
    const incoterm = INCOTERMS.find((i) => i.code === incotermCode) || INCOTERMS[1];
    const supplier = SUPPLIER_TIERS.find((s) => s.id === supplierId) || SUPPLIER_TIERS[0];
    const payment = PAYMENT_MODES.find((p) => p.id === paymentId) || PAYMENT_MODES[0];
    const qc = QC_LEVELS.find((q) => q.id === qcId) || QC_LEVELS[0];

    const adjustedGoodsCost = dealValue * (1 + supplier.pricePremium);
    const freightAndInsurance = dealValue * incoterm.freightRate;
    const escrowAndFees = dealValue * payment.feeRate + qc.costFlat;
    const customsDutyEstimate = adjustedGoodsCost * 0.05;
    const landedCost =
      adjustedGoodsCost + freightAndInsurance + escrowAndFees + customsDutyEstimate;

    // Effective defect / non-delivery exposure after QC & payment escrow protection
    const effectiveDefectProb = Math.min(
      0.85,
      supplier.defectProb * (1 - qc.mitigation * 0.75) * (1 + disruptionShock / 220)
    );
    const nonDeliveryExposure =
      payment.defaultLossFactor * (1 + disruptionShock / 160);

    const expectedFailureLoss =
      dealValue * (effectiveDefectProb * 0.65 + nonDeliveryExposure * 0.55);

    const riskAdjustedTotalCost = landedCost + expectedFailureLoss;
    const estimatedRetailValue = dealValue * 1.48;
    const riskAdjustedMarginPct =
      ((estimatedRetailValue - riskAdjustedTotalCost) / Math.max(riskAdjustedTotalCost, 1)) * 100;

    // Readiness score out of 100
    const incotermScore = Math.max(0, 25 - Math.round((incoterm.buyerRiskWeight * disruptionShock) / 90));
    const rawScore =
      supplier.score * 0.35 +
      payment.score * 0.35 +
      qc.score * 0.2 +
      incotermScore * 0.45;
    const readinessScore = Math.max(8, Math.min(100, Math.round(rawScore)));

    const estimatedDays = Math.round(
      incoterm.transitDays * (1 + (disruptionShock / 100) * 0.35) +
        (qc.id === "psi_lab" ? 3 : 0)
    );

    // 6-checkpoint timeline for visual stress curve
    const checkpoints = [
      { label: "التعاقد والتحقق", risk: Math.round(100 - supplier.score * 2.2) },
      { label: "الإنتاج والفحص", risk: Math.round(effectiveDefectProb * 100) },
      { label: "التخليص والميناء", risk: Math.round(incoterm.buyerRiskWeight * (0.6 + disruptionShock / 120)) },
      { label: "الشحن البحري", risk: Math.round(20 + disruptionShock * 0.55) },
      { label: "الجمارك والوصول", risk: Math.round(18 + disruptionShock * 0.45) },
      { label: "التسليم النهائي", risk: Math.max(6, Math.round(100 - readinessScore * 0.85)) },
    ];

    let tier = {
      label: "جاهزية مؤسسية مرتفعة — صفقة منضبطة",
      badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
      recommendation:
        "الهيكلة الحالية توازن بين تكلفة التوريد وحماية رأس المال عبر التحقق والضمان والفحص المسبق.",
    };

    if (readinessScore < 60) {
      tier = {
        label: "مخاطر مرتفعة — يُنصح بإعادة هيكلة شروط الصفقة",
        badgeClass: "bg-rose-500/15 text-rose-300 border-rose-500/30",
        recommendation:
          "الاعتماد على تحويل مباشر أو مورد غير موثق أو غياب الفحص يعرض الصفقة لخسائر متوقعة مرتفعة.",
      };
    } else if (readinessScore < 80) {
      tier = {
        label: "جاهزية متوسطة — تحسين نقاط الضبط المالي والجودة",
        badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
        recommendation:
          "تعزيز الفحص المسبق للشحن أو استخدام ضمان التجارة يرفع هامش الأمان عند حدوث اضطرابات الشحن.",
      };
    }

    return {
      incoterm,
      supplier,
      payment,
      qc,
      adjustedGoodsCost,
      freightAndInsurance,
      escrowAndFees,
      customsDutyEstimate,
      landedCost,
      expectedFailureLoss,
      riskAdjustedTotalCost,
      riskAdjustedMarginPct,
      readinessScore,
      estimatedDays,
      checkpoints,
      tier,
    };
  }, [dealValue, incotermCode, supplierId, paymentId, qcId, disruptionShock]);

  const handleSaveSimulation = async () => {
    setSubmitting(true);
    setStatusMsg("");

    const payload = {
      companyName: companyName.trim() || "مؤسسة استيراد تجريبية",
      productCategory,
      dealValue,
      incoterm: model.incoterm.code,
      landedCost: Math.round(model.landedCost),
      expectedLoss: Math.round(model.expectedFailureLoss),
      score: model.readinessScore,
      readinessLabel: model.tier.label,
      choices: [
        { step: "شروط التسليم", choice: model.incoterm.name, points: model.incoterm.buyerRiskWeight },
        { step: "تصنيف المورد", choice: model.supplier.label, points: model.supplier.score },
        { step: "آلية الدفع", choice: model.payment.label, points: model.payment.score },
        { step: "فحص الجودة", choice: model.qc.label, points: model.qc.score },
      ],
    };

    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${apiBase}/api/simulations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("API error");
      }

      const data = await res.json();
      setSavedRecord(data);
      setStatusMsg("تم حفظ نتيجة المحاكاة وتحليل المخاطر في قاعدة بيانات MongoDB.");
      await loadBenchmark();
    } catch {
      setSavedRecord(null);
      setStatusMsg("تم حساب النموذج بنجاح؛ تحقق من اتصال الخادم وMONGO_URI لحفظ السجل دائماً.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setDealValue(50000);
    setIncotermCode("FOB");
    setSupplierId("verified_gold");
    setPaymentId("trade_assurance");
    setQcId("psi_lab");
    setDisruptionShock(35);
    setSavedRecord(null);
    setStatusMsg("");
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-extrabold text-amber-300">
              <Calculator className="h-3.5 w-3.5" />
              محرك المحاكاة المالية وسلاسل الإمداد (v2.0)
            </span>
            <h1 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              محاكاة التكلفة الواصلة ومخاطر الاستيراد B2B
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              عدّل قيمة الصفقة، شروط الشحن (Incoterms)، مستوى التحقق من المورد، آلية السداد، ومستوى الفحص لاختبار التكلفة الإجمالية ومؤشر الجاهزية تحت ضغط اضطرابات الإمداد.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-200 transition hover:bg-slate-800"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              إعادة ضبط المتغيرات
            </button>
          </div>
        </div>

        {/* Main Engine Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 7 Columns: Controls */}
          <div className="space-y-6 lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="text-base font-extrabold text-white">1. بيانات الصفقة وحجم الطلب</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300">اسم الشركة / المشروع</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="مثال: شركة الأفق للتوريد"
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300">القطاع التجاري</label>
                  <select
                    value={productCategory}
                    onChange={(e) => setProductCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    <option value="معدات وآلات صناعية">معدات وآلات صناعية</option>
                    <option value="مواد خام وتغليف">مواد خام وتغليف</option>
                    <option value="إلكترونيات ومكونات">إلكترونيات ومكونات</option>
                    <option value="مستلزمات تجارية متنوعة">مستلزمات تجارية متنوعة</option>
                  </select>
                </div>
              </div>

              {/* Deal Value Slider */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-300">قيمة البضاعة الأساسية (USD)</span>
                  <span dir="ltr" className="text-base font-black text-amber-400">
                    {formatUsd(dealValue)}
                  </span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={250000}
                  step={5000}
                  value={dealValue}
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  className="mt-2.5 h-2 w-full cursor-pointer accent-amber-400"
                />
                <div className="mt-1 flex justify-between text-[11px] text-slate-500" dir="ltr">
                  <span>$10,000</span>
                  <span>$125,000</span>
                  <span>$250,000</span>
                </div>
              </div>

              {/* Disruption Shock Slider */}
              <div className="mt-6 border-t border-slate-800 pt-5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5 text-slate-300">
                    <Activity className="h-4 w-4 text-rose-400" />
                    مؤشر ضغط اضطراب سلاسل الإمداد (تأخير الموانئ والجمارك)
                  </span>
                  <span dir="ltr" className="text-sm font-black text-rose-400">
                    {disruptionShock}%
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={95}
                  step={5}
                  value={disruptionShock}
                  onChange={(e) => setDisruptionShock(Number(e.target.value))}
                  className="mt-2.5 h-2 w-full cursor-pointer accent-rose-400"
                />
              </div>
            </div>

            {/* Incoterms Selector */}
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="inline-flex items-center gap-2 text-base font-extrabold text-white">
                <Ship className="h-4 w-4 text-sky-400" />
                2. شروط التسليم الدولية (Incoterms)
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {INCOTERMS.map((term) => {
                  const active = term.code === incotermCode;
                  return (
                    <button
                      key={term.code}
                      type="button"
                      onClick={() => setIncotermCode(term.code)}
                      className={`cursor-pointer rounded-xl border p-3 text-right transition ${
                        active
                          ? "border-amber-400 bg-amber-400/15 text-white"
                          : "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <div className="text-sm font-black text-amber-300">{term.code}</div>
                      <div className="mt-0.5 text-[11px] text-slate-400">
                        شحن تقديري: {Math.round(term.freightRate * 100)}%
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 rounded-xl bg-slate-950/80 p-3 text-xs leading-6 text-slate-300">
                <strong className="text-amber-300">{model.incoterm.name}:</strong> {model.incoterm.note}
              </p>
            </div>

            {/* Supplier, Payment & QC Decisions */}
            <div className="glass-panel space-y-5 rounded-2xl p-6">
              <h2 className="text-base font-extrabold text-white">3. آليات الثقة والحوكمة وضبط الجودة</h2>

              <div>
                <label className="block text-xs font-bold text-amber-300">تصنيف المورد</label>
                <div className="mt-2 space-y-2">
                  {SUPPLIER_TIERS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSupplierId(s.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-right text-xs font-bold transition sm:text-sm ${
                        supplierId === s.id
                          ? "border-amber-400 bg-amber-400/10 text-white"
                          : "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <span>{s.label}</span>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        {s.pricePremium > 0 ? `+${Math.round(s.pricePremium * 100)}% سعر` : "سعر أساسي"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-300">آلية حماية السداد</label>
                <div className="mt-2 space-y-2">
                  {PAYMENT_MODES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaymentId(p.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-right text-xs font-bold transition sm:text-sm ${
                        paymentId === p.id
                          ? "border-amber-400 bg-amber-400/10 text-white"
                          : "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <span>{p.label}</span>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        رسوم {(p.feeRate * 100).toFixed(1)}%
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-300">فحص الجودة قبل الشحن</label>
                <div className="mt-2 space-y-2">
                  {QC_LEVELS.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setQcId(q.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-right text-xs font-bold transition sm:text-sm ${
                        qcId === q.id
                          ? "border-amber-400 bg-amber-400/10 text-white"
                          : "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <span>{q.label}</span>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        {q.costFlat > 0 ? formatUsd(q.costFlat) : "بدون رسوم فحص"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Live Financial & Risk Telemetry */}
          <div className="space-y-6 lg:col-span-5">
            <motion.div
              layout
              className="glass-panel sticky top-28 rounded-3xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-bold text-slate-400">مؤشر جاهزية الصفقة</span>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span dir="ltr" className="text-4xl font-black text-white">
                      {model.readinessScore}
                    </span>
                    <span className="text-xs font-bold text-slate-400">/ 100</span>
                  </div>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-extrabold ${model.tier.badgeClass}`}
                >
                  {model.estimatedDays} يوم تقديري
                </span>
              </div>

              <div className="mt-4">
                <p className="text-sm font-extrabold text-white">{model.tier.label}</p>
                <p className="mt-1 text-xs leading-6 text-slate-300">{model.tier.recommendation}</p>
              </div>

              {/* Financial Breakdown */}
              <div className="mt-6 space-y-2.5 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>قيمة البضاعة بعد تصنيف المورد</span>
                  <span dir="ltr" className="font-bold text-white">
                    {formatUsd(model.adjustedGoodsCost)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>الشحن والتأمين ({model.incoterm.code})</span>
                  <span dir="ltr" className="font-bold text-white">
                    {formatUsd(model.freightAndInsurance)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>الرسوم الجمركية التقديرية (5%)</span>
                  <span dir="ltr" className="font-bold text-white">
                    {formatUsd(model.customsDutyEstimate)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>تكلفة الضمان والفحص</span>
                  <span dir="ltr" className="font-bold text-white">
                    {formatUsd(model.escrowAndFees)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-800 pt-2.5 text-sm font-extrabold text-amber-300">
                  <span>التكلفة الواصلة (Landed Cost)</span>
                  <span dir="ltr">{formatUsd(model.landedCost)}</span>
                </div>
                <div className="flex justify-between text-rose-300">
                  <span className="inline-flex items-center gap-1">
                    <TrendingDown className="h-3.5 w-3.5" />
                    الخسارة المتوقعة من المخاطر
                  </span>
                  <span dir="ltr" className="font-bold">
                    {formatUsd(model.expectedFailureLoss)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-800 pt-2.5 text-xs font-bold text-emerald-300">
                  <span>هامش الربح المعدل بالمخاطر</span>
                  <span dir="ltr">{model.riskAdjustedMarginPct.toFixed(1)}%</span>
                </div>
              </div>

              {/* SVG Risk Curve Across Stages */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldAlert className="h-4 w-4 text-amber-400" />
                    منحنى المخاطر عبر مراحل الصفقة
                  </span>
                  <span className="text-[11px] text-slate-400">0% - 100%</span>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4">
                  <svg viewBox="0 0 300 90" className="h-24 w-full overflow-visible">
                    <line x1="0" y1="80" x2="300" y2="80" stroke="#1e293b" strokeWidth="1" />
                    <line x1="0" y1="20" x2="300" y2="20" stroke="#1e293b" strokeDasharray="3 3" strokeWidth="1" />
                    <polyline
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="2.5"
                      points={model.checkpoints
                        .map((cp, idx) => {
                          const x = (idx / (model.checkpoints.length - 1)) * 280 + 10;
                          const y = 80 - Math.min(95, cp.risk) * 0.65;
                          return `${x},${y}`;
                        })
                        .join(" ")}
                    />
                    {model.checkpoints.map((cp, idx) => {
                      const x = (idx / (model.checkpoints.length - 1)) * 280 + 10;
                      const y = 80 - Math.min(95, cp.risk) * 0.65;
                      return (
                        <circle key={cp.label} cx={x} cy={y} r="3.5" fill="#f59e0b" />
                      );
                    })}
                  </svg>
                  <div className="mt-2 grid grid-cols-3 gap-1 text-[10px] text-slate-400 sm:grid-cols-6">
                    {model.checkpoints.map((cp) => (
                      <div key={cp.label} className="truncate text-center">
                        {cp.label}: <span className="font-bold text-slate-200">{cp.risk}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Save to MongoDB */}
              <button
                type="button"
                disabled={submitting}
                onClick={handleSaveSimulation}
                className="mt-6 w-full cursor-pointer rounded-xl bg-amber-400 py-3.5 text-sm font-black text-slate-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300 disabled:opacity-60"
              >
                {submitting ? "جاري حفظ التحليل..." : "حفظ السيناريو في قاعدة البيانات (MongoDB)"}
              </button>

              {statusMsg && (
                <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-slate-950 p-3 text-xs font-bold text-amber-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{statusMsg}</span>
                </p>
              )}

              {savedRecord?.percentileBetterThan !== undefined && (
                <p className="mt-2 text-center text-xs font-bold text-emerald-300">
                  أداؤك أفضل من {savedRecord.percentileBetterThan}% من المحاكيات المسجلة.
                </p>
              )}
            </motion.div>
          </div>
        </div>

        {/* Live MongoDB Benchmark Feed */}
        <div className="glass-panel mt-12 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-amber-400/10 p-2.5 text-amber-400">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white">سجل المحاكيات المباشر من MongoDB</h2>
                <p className="text-xs text-slate-400">
                  مقارنة حية لنتائج الصفقات التي اختبرها المستخدمون ولجنة المناقشة
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-xs">
              <div>
                <span className="text-slate-400">إجمالي المحاكيات: </span>
                <strong dir="ltr" className="text-sm font-black text-amber-400">
                  {benchmark.totalSimulations}
                </strong>
              </div>
              <div>
                <span className="text-slate-400">متوسط الجاهزية: </span>
                <strong dir="ltr" className="text-sm font-black text-emerald-400">
                  {benchmark.averageScore} / 100
                </strong>
              </div>
            </div>
          </div>

          {benchmark.latest.length === 0 ? (
            <p className="mt-5 text-sm text-slate-400">
              لا توجد محاكيات مسجلة بعد أو لم يتم ربط قاعدة البيانات بعد—احفظ أول سيناريو أعلاه ليظهر هنا مباشرة.
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {benchmark.latest.slice(0, 6).map((item, idx) => (
                <div
                  key={item._id || idx}
                  className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-white">
                      {item.companyName || "شركة تجريبية"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-0.5 text-xs font-black text-amber-300">
                      <Award className="h-3.5 w-3.5" />
                      {item.score}/100
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.productCategory} {item.incoterm ? `• ${item.incoterm}` : ""}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-slate-200">{item.readinessLabel}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
