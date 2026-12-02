import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import TheoryPage from "./pages/TheoryPage";
import AlibabaModelPage from "./pages/AlibabaModelPage";
import SwotAnalysisPage from "./pages/SwotAnalysisPage";

function SimulatorPlaceholder({ onBackHome }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <span className="inline-block rounded-full bg-amber-400/10 px-4 py-1 text-xs font-bold text-amber-400">
        المرحلة الثالثة — المحاكي التفاعلي وMongoDB
      </span>
      <h1 className="mt-4 text-3xl font-black text-white sm:text-4xl">
        محاكاة صفقة استيراد (الجانب التفاعلي)
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-300">
        سيتم إضافة المحاكي الكامل وخادم Express + MongoDB في الدفعة القادمة.
      </p>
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
      {currentPage === "theory" && <TheoryPage onNavigate={setCurrentPage} />}
      {currentPage === "alibaba" && <AlibabaModelPage onNavigate={setCurrentPage} />}
      {currentPage === "simulator" && <SimulatorPlaceholder onBackHome={setCurrentPage} />}
      {currentPage === "swot" && <SwotAnalysisPage />}

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
