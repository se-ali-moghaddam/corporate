import { motion } from 'framer-motion';
import { Brain, Code2, Compass, PenTool, ArrowLeft } from 'lucide-react';
import { SectionHeading } from './ui';
import { RevealStagger, RevealItem } from './Reveal';

const SERVICES = [
  {
    icon: Brain,
    title: 'هوش مصنوعی و اتوماسیون',
    desc: 'توسعه Agent های هوشمند و سیستم‌های خودکار برای افزایش بهره‌وری و کاهش هزینه‌های عملیاتی.',
    tags: ['Agent‌های هوشمند', 'اتوماسیون', 'پردازش زبان'],
  },
  {
    icon: Code2,
    title: 'طراحی و توسعه نرم‌افزار',
    desc: 'ساخت وب اپلیکیشن‌ها و محصولات دیجیتال مقیاس‌پذیر با جدیدترین فناوری‌های روز دنیا.',
    tags: ['وب اپلیکیشن', 'محصول دیجیتال', 'مقیاس‌پذیر'],
  },
  {
    icon: Compass,
    title: 'مشاوره تحول دیجیتال',
    desc: 'کمک به شرکت‌ها برای ورود به عصر دیجیتال و طراحی نقشه راه تحول سازمانی.',
    tags: ['نقشه راه', 'تحول سازمانی', 'استراتژی'],
  },
  {
    icon: PenTool,
    title: 'طراحی تجربه کاربری',
    desc: 'طراحی رابط‌های مدرن و کاربرمحور با تمرکز بر سادگی، زیبایی و دسترسی‌پذیری.',
    tags: ['UI/UX', 'کاربرمحور', 'دسترسی‌پذیر'],
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="خدمات ما"
          title={<>راهکارهای جامع برای <span className="gradient-text">تحول دیجیتال</span> کسب‌وکار شما</>}
          description="ما مجموعه‌ای از خدمات تخصصی را برای کمک به سازمان‌ها در مسیر تحول دیجیتال ارائه می‌دهیم."
        />

        <RevealStagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <RevealItem key={s.title}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                className="group relative h-full overflow-hidden rounded-3xl glass p-7 card-hover"
              >
                {/* hover glow */}
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500/20 to-cyanx-500/20 ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110">
                    <s.icon className="h-7 w-7 text-brand-300" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{s.desc}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400 ring-1 ring-white/5">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-brand-300 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    بیشتر بدانید
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  </div>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
