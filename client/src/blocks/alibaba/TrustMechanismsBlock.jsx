import { motion } from "motion/react";
import { ShieldCheck, Lock, ClipboardCheck, Globe2 } from "lucide-react";

const MECHANISMS = [
  {
    icon: ShieldCheck,
    title: "التحقق من هوية وقدرات المورد (Verified)",
    desc: "فحص السجلات القانونية والقدرات الإنتاجية للمصانع للحد من الموردين الوهميين أو الوسطاء غير المؤهلين.",
  },
  {
    icon: Lock,
    title: "ضمان التجارة وحماية المدفوعات (Trade Assurance)",
    desc: "توفير إطار تعاقدي ومالي يساعد المشترين على حماية طلباتهم من عدم الشحن أو مخالفة المواصفات المتفق عليها.",
  },
  {
    icon: ClipboardCheck,
    title: "فحص الجودة والتدقيق قبل الشحن",
    desc: "تمكين المشترين من التحقق من جودة المنتجات ومطابقتها للمعايير قبل خروج الشحنة من بلد المنشأ.",
  },
  {
    icon: Globe2,
    title: "الشفافية والبيانات التراكمية",
    desc: "الاستفادة من سجل المعاملات، تقييمات المشترين، وبيانات الأداء لتقليل حالة عدم اليقين في التجارة الدولية.",
  },
];

export default function TrustMechanismsBlock() {
  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold text-amber-400">بنية الثقة والحوكمة</span>
          <h2 className="mt-2 text-2xl font-black text-white sm:text-4xl">
            كيف تعالج المنصة مخاطر التجارة العابرة للحدود؟
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            تُعد الثقة حجر الأساس في الصفقات الدولية عالية القيمة؛ لذلك تعتمد المنصة على طبقات متعددة للتحقق والحماية.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MECHANISMS.map((mech, idx) => {
            const Icon = mech.icon;
            return (
              <motion.div
                key={mech.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -4, borderColor: "rgba(251, 191, 36, 0.45)" }}
                className="glass-panel rounded-2xl p-6 transition-colors"
              >
                <div className="inline-flex rounded-xl bg-amber-400/10 p-2.5 text-amber-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-extrabold text-white">{mech.title}</h3>
                <p className="mt-2.5 text-xs leading-6 text-slate-300 sm:text-sm">{mech.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
