import { NAV_PAGES } from "./Navbar";

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90 py-10 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div>
          <p className="text-sm font-extrabold text-white">
            حلقة بحث: دور الأسواق الرقمية B2B في تطوير سلاسل الإمداد (دراسة حالة Alibaba.com)
          </p>
          <p className="mt-1.5 text-xs font-bold text-amber-400">
            إعداد الطلاب: الاسم الأول، الاسم الثاني، الاسم الثالث
          </p>
          <p className="mt-1 text-xs text-slate-400">
            منصة تحليلية وتفاعلية مبنية بتقنيات React وTailwind CSS وNode.js وMongoDB.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {NAV_PAGES.map((page) => (
            <button
              key={page.id}
              type="button"
              onClick={() => {
                onNavigate(page.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="cursor-pointer text-xs font-bold text-slate-300 transition hover:text-amber-400"
            >
              {page.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
