import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { BookMarked, MessageSquarePlus, Star, CheckCircle2 } from "lucide-react";

const REFERENCES = [
  {
    title: "Alibaba.com Global B2B Ecosystem & Trade Assurance Overview",
    source: "Alibaba Group Research & Platform Documentation",
    note: "مرجع حول بنية التحقق من الموردين وحماية المعاملات الدولية بين الشركات.",
  },
  {
    title: "Digital Platforms and Global Value Chains in International Trade",
    source: "UNCTAD / World Trade Organization (WTO) Reports",
    note: "تحليل أثر الأسواق الرقمية في خفض تكاليف المعاملات ودمج المنشآت الصغيرة والمتوسطة.",
  },
  {
    title: "Incoterms® Rules and Cross-Border Supply Chain Risk Allocation",
    source: "International Chamber of Commerce (ICC)",
    note: "الإطار المرجعي لتوزيع المخاطر والتكاليف اللوجستية والتأمينية في عقود الاستيراد.",
  },
  {
    title: "Platform Strategy, Network Effects, and Trust Mechanisms in B2B E-Commerce",
    source: "Harvard Business Review / Management Science Literature",
    note: "دراسة اقتصاديات المنصات متعددة الأطراف وآليات تقليل عدم تماثل المعلومات.",
  },
];

export default function ReferencesAndFeedbackBlock() {
  const [reviewerName, setReviewerName] = useState("");
  const [role, setRole] = useState("طالب / باحث");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [recentFeedback, setRecentFeedback] = useState([]);

  const fetchFeedback = async () => {
    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${apiBase}/api/feedback`);
      if (res.ok) {
        const data = await res.json();
        setRecentFeedback(Array.isArray(data) ? data : []);
      }
    } catch {
      // Offline fallback
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setSubmitting(true);
    setFeedbackMsg("");

    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${apiBase}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reviewerName: reviewerName.trim() || "مشارك في المناقشة",
          role,
          rating,
          comment: comment.trim(),
        }),
      });

      if (!res.ok) throw new Error("Failed");

      setComment("");
      setFeedbackMsg("تم تسجيل ملاحظتك وتقييمك بنجاح في قاعدة البيانات.");
      await fetchFeedback();
    } catch {
      setFeedbackMsg("تعذر الإرسال حالياً—تأكد من اتصال الخادم وقاعدة البيانات.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Academic References */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <BookMarked className="h-5 w-5 text-amber-400" />
              <h2 className="text-2xl font-black text-white">المراجع والمصادر العلمية</h2>
            </div>
            <p className="mt-2 text-sm text-slate-300">
              الأطر النظرية والتقارير الدولية المعتمدة في إعداد حلقة البحث ونموذج المحاكاة:
            </p>

            <div className="mt-6 space-y-4">
              {REFERENCES.map((ref, idx) => (
                <motion.div
                  key={ref.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="glass-panel rounded-2xl p-5"
                >
                  <span className="text-[11px] font-extrabold text-amber-400">{ref.source}</span>
                  <h3 dir="ltr" className="mt-1 text-left text-sm font-extrabold text-white">
                    {ref.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-300">{ref.note}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Interactive Feedback & Committee Notes */}
          <div className="lg:col-span-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <MessageSquarePlus className="h-5 w-5 text-amber-400" />
                <h2 className="text-xl font-black text-white">
                  سجل ملاحظات وتقييم لجنة المناقشة والزوار
                </h2>
              </div>
              <p className="mt-1.5 text-xs leading-6 text-slate-400">
                أضف تقييمك العلمي أو ملاحظاتك حول العرض ومحرك المحاكاة ليتم حفظها وعرضها مباشرة.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-300">الاسم</label>
                    <input
                      type="text"
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="د. / أ. الاسم الكريم"
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300">الصفة</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option value="أستاذ مشرف / عضو لجنة">أستاذ مشرف / عضو لجنة</option>
                      <option value="طالب / باحث">طالب / باحث</option>
                      <option value="مختص سلاسل إمداد">مختص سلاسل إمداد</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300">التقييم العام</label>
                  <div className="mt-2 flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border transition ${
                          rating >= star
                            ? "border-amber-400 bg-amber-400/20 text-amber-300"
                            : "border-slate-800 bg-slate-950 text-slate-500"
                        }`}
                      >
                        <Star className="h-4 w-4 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300">الملاحظة أو التوصية</label>
                  <textarea
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="اكتب ملاحظاتك حول التحليل الاستراتيجي أو محرك محاكاة الصفقات..."
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-xl bg-amber-400 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-300 disabled:opacity-60"
                >
                  {submitting ? "جاري الإرسال..." : "إرسال التقييم وحفظه"}
                </button>

                {feedbackMsg && (
                  <p className="flex items-center gap-2 rounded-xl bg-slate-950 p-3 text-xs font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{feedbackMsg}</span>
                  </p>
                )}
              </form>

              {recentFeedback.length > 0 && (
                <div className="mt-6 space-y-3 border-t border-slate-800 pt-5">
                  <h3 className="text-xs font-extrabold text-amber-400">أحدث الملاحظات المسجلة</h3>
                  {recentFeedback.slice(0, 4).map((item, idx) => (
                    <div
                      key={item._id || idx}
                      className="rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-white">
                          {item.reviewerName} <span className="text-slate-400">({item.role})</span>
                        </span>
                        <span className="font-bold text-amber-300">{item.rating}/5 ★</span>
                      </div>
                      <p className="mt-1.5 leading-6 text-slate-300">{item.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
