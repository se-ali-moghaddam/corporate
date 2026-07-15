import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { SectionHeading } from './ui';
import { RevealStagger, RevealItem } from './Reveal';

const PROJECTS = [
  {
    title: 'سیستم مدیریت مشتریان هوشمند',
    category: 'هوش مصنوعی',
    desc: 'پلتفرم یکپارچه مدیریت ارتباط با مشتری با قابلیت پیش‌بینی رفتار و خودکارسازی فرآیندها.',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['AI', 'CRM', 'اتوماسیون'],
  },
  {
    title: 'پلتفرم فروش آنلاین',
    category: 'توسعه نرم‌افزار',
    desc: 'فروشگاه‌ساز سازمانی با امکانات پیشرفته انبار، پرداخت و گزارش‌گیری بلادرنگ.',
    image: 'https://images.pexels.com/photos/2305448/pexels-photo-2305448.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['E-commerce', 'وب', 'مقیاس‌پذیر'],
  },
  {
    title: 'دستیار هوش مصنوعی سازمانی',
    category: 'هوش مصنوعی',
    desc: 'چت‌بات هوشمند مبتنی بر LLM برای پاسخگویی به پرسش‌های کارکنان و خودکارسازی پشتیبانی.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['LLM', 'چت‌بات', 'پشتیبانی'],
  },
  {
    title: 'اتوماسیون فرآیندهای کسب‌وکار',
    category: 'تحول دیجیتال',
    desc: 'سیستم یکپارچه اتوماسیون فرآیندهای سازمانی با اتصال به بیش از ۳۰ سرویس خارجی.',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['BPM', 'یکپارچه‌سازی', 'اتوماسیون'],
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="نمونه کارها"
          title={<>پروژه‌هایی که <span className="gradient-text">افتخار ساختشان</span> را داشتیم</>}
          description="نگاهی به مجموعه‌ای از پروژه‌هایی که با همکاری مشتریانمان به نتیجه رسانده‌ایم."
        />

        <RevealStagger className="mt-16 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((p) => (
            <RevealItem key={p.title}>
              <motion.a
                href="#contact"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                className="group relative block overflow-hidden rounded-3xl glass"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                  <span className="absolute right-4 top-4 rounded-full glass-strong px-3 py-1 text-xs font-medium text-cyanx-300">
                    {p.category}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-xl font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    {p.desc}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-slate-400 ring-1 ring-white/5">
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-l from-brand-600 to-cyanx-500 text-white transition-transform group-hover:-translate-x-1">
                      <ArrowLeft className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.a>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
