import { useState } from "react";

export const NAV_PAGES = [
  { id: "home", label: "الرئيسية (Home)" },
  { id: "theory", label: "أسواق B2B vs B2C (الإطار النظري)" },
  { id: "alibaba", label: "نموذج عمل علي بابا (دراسة الحالة)" },
  { id: "simulator", label: "محاكاة صفقة استيراد (الجانب التفاعلي)" },
  { id: "swot", label: "التحليل الاستراتيجي والمراجع (SWOT والنتائج)" },
];

export default function Navbar({ currentPage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (pageId) => {
    onNavigate(pageId);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="flex items-center gap-2.5 text-right focus:outline-none"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400 font-extrabold text-slate-950">
            B2B
          </span>
          <span className="text-sm font-bold text-white sm:text-base">
            حلقة بحث — التجارة الدولية
          </span>
        </button>

        <nav aria-label="القائمة العلوية" className="hidden lg:flex lg:items-center lg:gap-1.5">
          {NAV_PAGES.map((page) => {
            const active = currentPage === page.id;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => handleSelect(page.id)}
                className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition xl:text-sm ${
                  active
                    ? "bg-amber-400 text-slate-950 shadow-sm shadow-amber-400/20"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                }`}
              >
                {page.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="فتح أو إغلاق القائمة"
          className="inline-flex items-center justify-center rounded-lg border border-slate-700 p-2 text-slate-200 hover:bg-slate-800 lg:hidden"
        >
          {mobileOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800 bg-slate-900 px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_PAGES.map((page) => {
              const active = currentPage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handleSelect(page.id)}
                  className={`w-full rounded-lg px-3.5 py-2.5 text-right text-sm font-semibold transition ${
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
        </div>
      )}
    </header>
  );
}
