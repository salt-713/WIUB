import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Activity, Globe, Menu, X, Database } from "lucide-react";

export const NAV_PAGES = [
  { id: "home", label: "الرئيسية" },
  { id: "theory", label: "الإطار النظري (B2B vs B2C)" },
  { id: "alibaba", label: "دراسة حالة علي بابا" },
  { id: "simulator", label: "محرك المحاكاة والذكاء المالي" },
  { id: "swot", label: "التحليل الاستراتيجي والمراجع" },
];

export default function Navbar({ currentPage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dbConnected, setDbConnected] = useState(null);

  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_URL || "";
    fetch(`${apiBase}/api/health`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setDbConnected(Boolean(data?.dbConnected ?? data?.status === "ok")))
      .catch(() => setDbConnected(false));
  }, []);

  const handleSelect = (pageId) => {
    onNavigate(pageId);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl">
      <div className="border-b border-slate-800/60 bg-slate-900/80 px-4 py-1.5 text-[11px] text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-400">
              <Activity className="h-3.5 w-3.5 animate-pulse" />
              منظومة تحليل سلاسل الإمداد الرقمية v2.0
            </span>
            <span className="hidden items-center gap-1 text-slate-400 sm:inline-flex">
              <Globe className="h-3.5 w-3.5 text-sky-400" />
              نطاق التغطية: +190 دولة | 40+ قطاع صناعي
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Database className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-slate-400">حالة الخادم:</span>
            {dbConnected === null ? (
              <span className="text-slate-400">جاري الفحص...</span>
            ) : dbConnected ? (
              <span className="inline-flex items-center gap-1.5 font-bold text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                متصل (Live API)
              </span>
            ) : (
              <span className="font-bold text-amber-400">وضع المحاكاة المحلية</span>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => handleSelect("home")}
          className="flex cursor-pointer items-center gap-3 text-right focus:outline-none"
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 font-black text-slate-950 shadow-lg shadow-amber-500/20">
            B2B
          </span>
          <div>
            <span className="block text-sm font-extrabold text-white sm:text-base">
              حلقة بحث — التجارة الدولية
            </span>
            <span className="block text-[11px] font-medium text-slate-400">
              نموذج علي بابا وهندسة سلاسل الإمداد
            </span>
          </div>
        </motion.button>

        <nav aria-label="القائمة العلوية" className="hidden lg:flex lg:items-center lg:gap-1">
          {NAV_PAGES.map((page) => {
            const active = currentPage === page.id;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => handleSelect(page.id)}
                className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition xl:text-sm ${
                  active ? "text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-amber-400 shadow-md shadow-amber-400/25"
                  />
                )}
                <span className="relative z-10">{page.label}</span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="فتح أو إغلاق القائمة"
          className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-700 p-2 text-slate-200 hover:bg-slate-800 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-slate-800 bg-slate-900/95 px-4 lg:hidden"
          >
            <div className="flex flex-col gap-1.5 py-3">
              {NAV_PAGES.map((page) => {
                const active = currentPage === page.id;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handleSelect(page.id)}
                    className={`w-full cursor-pointer rounded-xl px-4 py-2.5 text-right text-sm font-bold transition ${
                      active
                        ? "bg-amber-400 text-slate-950"
                        : "text-slate-200 hover:bg-slate-800"
                    }`}
                  >
                    {page.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
