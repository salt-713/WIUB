import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";

function SectionPlaceholder({ title, subtitle, onBackHome }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <span className="inline-block rounded-full bg-amber-400/10 px-4 py-1 text-xs font-bold text-amber-400">
        وحدة بحثية قيد التوسيع
      </span>
      <h1 className="mt-4 text-3xl font-black text-white sm:text-4xl">{title}</h1>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-300">{subtitle}</p>
      <button
        type="button"
        onClick={() => {
          onBackHome("home");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="mt-8 cursor-pointer rounded-xl bg-amber-400 px-6 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300"
      >
        العودة إلى الصفحة الرئيسية
      </button>
    </main>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100" dir="rtl">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

      {currentPage === "home" && <HomePage onNavigate={setCurrentPage} />}

      {currentPage === "theory" && (
        <SectionPlaceholder
          title="أسواق B2B vs B2C (الإطار النظري)"
          subtitle="مقارنة شاملة بين سلوك المشتري الفردي والمشتري التجاري، وخصائص سلاسل الإمداد الرقمية."
          onBackHome={setCurrentPage}
        />
      )}

      {currentPage === "alibaba" && (
        <SectionPlaceholder
          title="نموذج عمل علي بابا (دراسة الحالة)"
          subtitle="تحليل مصادر الإيرادات، ضمان التجارة (Trade Assurance)، وآليات بناء الثقة بين الشركات والموردين."
          onBackHome={setCurrentPage}
        />
      )}

      {currentPage === "simulator" && (
        <SectionPlaceholder
          title="محاكاة صفقة استيراد (الجانب التفاعلي)"
          subtitle="اختبر قرارات الاستيراد خطوة بخطوة واحسب جاهزية الشركة مع حفظ النتائج في MongoDB."
          onBackHome={setCurrentPage}
        />
      )}

      {currentPage === "swot" && (
        <SectionPlaceholder
          title="التحليل الاستراتيجي والمراجع (SWOT والنتائج)"
          subtitle="نقاط القوة والضعف والفرص والتهديدات لمنصة علي بابا مع المراجع العلمية وتقييم الحضور."
          onBackHome={setCurrentPage}
        />
      )}

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
