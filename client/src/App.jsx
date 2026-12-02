import { useState } from "react";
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
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100" dir="rtl">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="flex-1">{renderPage()}</div>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
