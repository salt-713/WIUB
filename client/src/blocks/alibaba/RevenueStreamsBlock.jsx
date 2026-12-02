import { motion } from "motion/react";
import { DollarSign, Megaphone, Shield, PackageCheck } from "lucide-react";

const STREAMS = [
  {
    icon: DollarSign,
    title: "العضويات والاشتراكات السنوية للموردين",
    share: "ركيزة أساسية",
    summary:
      "اشتراك الموردين (مثل العضويات الذهبية والمتقدمة) للحصول على واجهة تجارية متكاملة، وأدوات عرض المنتجات، والظهور أمام المشترين الدوليين.",
    valueLogic: "يوفر للمورد قناة تصدير مستدامة، وللمنصة إيراداً متكرراً مستقراً.",
  },
  {
    icon: Megaphone,
    title: "الخدمات التسويقية والظهور المدفوع",
    share: "نمو متسارع",
    summary:
      "حلول الترويج والكلمات المفتاحية والحملات الموجهة التي تساعد المصانع والموردين على الوصول إلى المشترين ذوي نية الشراء المرتفعة.",
    valueLogic: "يربط ميزانية التسويق مباشرة بالطلب التجاري والظهور المستهدف.",
  },
  {
    icon: PackageCheck,
    title: "الخدمات اللوجستية وسلاسل الإمداد",
    share: "تكامل تشغيلي",
    summary:
      "تقديم حلول الشحن البحري والجوي، والتخليص الجمركي، والتخزين، والتتبع لتسهيل نقل البضائع من المصنع إلى وجهة المشتري.",
    valueLogic: "يحول المنصة من مجرد دليل موردين إلى منظومة تنفيذ لوجستي.",
  },
  {
    icon: Shield,
    title: "خدمات الضمان والتمويل والخدمات القيمة المضافة",
    share: "تعزيز الثقة",
    summary:
      "خدمات التحقق والفحص، وحماية الدفعات والضمان التجاري، وأدوات التمويل والتأمين التي تقلل احتكاك التجارة العابرة للحدود.",
    valueLogic: "يرفع معدل إتمام الصفقات عبر معالجة مخاطر التعثر والجودة.",
  },
];

export default function RevenueStreamsBlock() {
  return (
    <section className="border-b border-slate-800/80 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold text-amber-400">نموذج الأعمال والإيرادات</span>
          <h2 className="mt-2 text-2xl font-black text-white sm:text-4xl">
            مصادر الإيرادات والخدمات في نموذج Alibaba.com
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            لا يعتمد نموذج علي بابا B2B على مصدر دخل واحد، بل يبني قيمة متعددة الطبقات تربط الظهور التجاري بالثقة واللوجستيات.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {STREAMS.map((stream, idx) => {
            const Icon = stream.icon;
            return (
              <motion.div
                key={stream.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="rounded-xl bg-amber-400/10 p-2.5 text-amber-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-xs font-extrabold text-amber-300">
                      {stream.share}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-white">{stream.title}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-300">{stream.summary}</p>
                </div>

                <p className="mt-4 rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-xs font-semibold text-slate-300">
                  <span className="text-amber-400">الأثر الاقتصادي: </span>
                  {stream.valueLogic}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
