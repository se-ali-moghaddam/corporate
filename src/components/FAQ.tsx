import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { SectionHeading } from './ui';
import { Reveal } from './Reveal';

const FAQS = [
  {
    q: 'هزینه طراحی یک پروژه چقدر است؟',
    a: 'هزینه هر پروژه بسته به دامنه، پیچیدگی و فناوری‌های به‌کاررفته متفاوت است. پس از جلسه مشاوره اولیه و تعیین دقیق نیازها، پیشنهاد قیمت شفاف و تفکیک‌شده‌ای ارائه می‌دهیم.',
  },
  {
    q: 'زمان اجرای پروژه معمولا چقدر است؟',
    a: 'بسته به ابعاد پروژه، زمان اجرا از ۲ هفته برای MVP تا ۶ ماه برای سیستم‌های سازمانی متغیر است. ما در جلسه ابتدایی یک نقشه راه زمانی دقیق به شما ارائه می‌دهیم.',
  },
  {
    q: 'آیا پشتیبانی پس از تحویل دارید؟',
    a: 'بله. تمام پروژه‌ها شامل ۳ ماه پشتیبانی رایگان پس از تحویل هستند و پس از آن می‌توانید قرارداد پشتیبانی ماهانه را امضا کنید تا دسترسی به تیم فنی همواره تضمین شود.',
  },
  {
    q: 'چه فناوری‌هایی استفاده می‌کنید؟',
    a: 'ما از مدرن‌ترین فناوری‌ها استفاده می‌کنیم: React، Next.js، Python، Node.js، مدل‌های زبانی بزرگ (LLM)، پلتفرم‌های ابری و ابزارهای DevOps. انتخاب استک فنی بر اساس نیاز پروژه انجام می‌شود.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="سوالات متداول"
          title={<>پاسخ به <span className="gradient-text">پرسش‌های رایج</span></>}
          description="اگر پاسخ پرسش خود را در اینجا پیدا نکردید، با ما در تماس باشید."
        />

        <div className="mt-14 flex flex-col gap-4">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div
                  className={`overflow-hidden rounded-2xl glass transition-colors ${
                    isOpen ? 'ring-1 ring-brand-400/30' : ''
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-right"
                  >
                    <span className="text-base font-semibold text-white sm:text-lg">{f.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        isOpen ? 'bg-gradient-to-br from-brand-600 to-cyanx-500 text-white' : 'bg-white/5 text-brand-300'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400 sm:text-base">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
