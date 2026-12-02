import { useState } from "react";

const REFERENCES = [
  "Alibaba Group — Investor Relations & Platform Overview Documentation (Alibaba.com).",
  "Chaffey, D. — Digital Business and E-Commerce Management (Pearson).",
  "Turban, E., et al. — Electronic Commerce: A Managerial and Social Networks Perspective (Springer).",
  "مراجع ومصادر حلقة البحث المعتمدة في مادة إدارة الأعمال والتجارة الدولية.",
];

export default function ReferencesAndFeedbackBlock() {
  const [reviewerName, setReviewerName] = useState("");
  const [role, setRole] = useState("لجنة المناقشة / دكتور المادة");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      setStatus({ type: "error", message: "يرجى كتابة الملاحظة أو التقييم قبل الإرسال." });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${apiBase}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reviewerName: reviewerName.trim() || "زائر أكاديمي",
          role,
          comment: comment.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error("تعذر حفظ الملاحظة على الخادم.");
      }

      setReviewerName("");
      setComment("");
      setStatus({
        type: "success",
        message: "تم تسجيل ملاحظتك بنجاح في قاعدة البيانات (MongoDB).",
      });
    } catch {
      setStatus({
        type: "error",
        message: "الخادم غير متصل حالياً؛ تأكد من تشغيل خادم Express وربط MongoDB في المرحلة الثالثة.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-slate-950 py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <h2 className="text-2xl font-extrabold text-white">المراجع والمصادر العلمية</h2>
          <ul className="mt-5 space-y-3.5">
            {REFERENCES.map((ref, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm leading-7 text-slate-300"
              >
                [{idx + 1}] {ref}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-7">
            <h2 className="text-2xl font-extrabold text-white">تقييم وملاحظات لجنة المناقشة</h2>
            <p className="mt-1.5 text-sm text-slate-400">
              يُحفظ التقييم مباشرة في قاعدة بيانات MongoDB عبر واجهة البرمجة (API).
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300">الاسم (اختياري)</label>
                <input
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="مثال: د. أحمد / طالب"
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300">الصفة</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                >
                  <option value="لجنة المناقشة / دكتور المادة">لجنة المناقشة / دكتور المادة</option>
                  <option value="زميل / زميل مشارك">زميل / زميل مشارك</option>
                  <option value="زائر مهتم بالتجارة B2B">زائر مهتم بالتجارة B2B</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300">الملاحظة أو التقييم</label>
                <textarea
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="اكتب ملاحظاتك حول المحتوى البحثي أو التجربة التفاعلية..."
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full cursor-pointer rounded-xl bg-amber-400 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300 disabled:opacity-60"
              >
                {submitting ? "جاري الإرسال..." : "إرسال التقييم إلى قاعدة البيانات"}
              </button>

              {status.message && (
                <p
                  className={`rounded-xl p-3 text-xs font-bold sm:text-sm ${
                    status.type === "success"
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-rose-500/15 text-rose-300"
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
