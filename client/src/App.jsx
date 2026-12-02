import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import TheoryPage from "./pages/TheoryPage";
import AlibabaModelPage from "./pages/AlibabaModelPage";
import ImportSimulatorPage from "./pages/ImportSimulatorPage";
import SwotAnalysisPage from "./pages/SwotAnalysisPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "theory":
        return <TheoryPage onNavigate={setCurrentPage} />;
      case "alibaba":
        return <AlibabaModelPage onNavigate={setCurrentPage} />;
      case "simulator":
        return <ImportSimulatorPage />;
      case "swot":
        return <SwotAnalysisPage />;
      case "home":
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="bg-grid-pattern flex min-h-screen flex-col bg-slate-950 text-slate-100" dir="rtl">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
