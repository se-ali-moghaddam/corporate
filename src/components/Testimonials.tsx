import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeading } from './ui';

const TESTIMONIALS = [
  {
    name: 'سارا محمدی',
    company: 'مدیر فناوری، گروه صنعتی پارس',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'همکاری با تیم آرمان دیجیتال تجربه‌ای فوق‌العاده بود. سیستم اتوماسیون فرآیندها که برای ما توسعه دادند، بهره‌وری واحد عملیات را ۴۰٪ افزایش داد.',
  },
  {
    name: 'رضا کریمی',
    company: 'مدیرعامل، فروشگاه آنلاین دیجی‌مارکت',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'پلتفرمی که آرمان دیجیتال برای ما ساخت، توانست در کمتر از شش ماه تعداد سفارش‌های روزانه را دو برابر کند. تیم حرفه‌ای و متعهدی دارند.',
  },
  {
    name: 'مریم احمدی',
    company: 'رئیس هیأت مدیره، هلدینگ آریا',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'مشاوره تحول دیجیتال آرمان دیجیتال مسیر ما را به سوی مدرن‌سازی کامل سازمان هموار کرد. نگاه استراتژیک و اجرای دقیقشان впечатляющий است.',
  },
  {
    name: 'امیر رضایی',
    company: 'مدیر محصول، استارتاپ فین‌تک نوین',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'دستیار هوش مصنوعی که آرمان دیجیتال توسعه داد، بار پشتیبانی تیم ما را به‌طور چشمگیری کاهش داد و رضایت کاربران را بالا برد.',
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (d: number) => {
    setDir(d);
    setIndex((p) => (p + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const t = TESTIMONIALS[index];

  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="نظرات مشتریان"
          title={<>آنچه <span className="gradient-text">مشتریان ما</span> می‌گویند</>}
          description="رضایت مشتریان ما معیار موفقیت ماست. در ادامه تجربه چند نفر از همکارانمان را می‌خوانید."
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          <div className="relative overflow-hidden rounded-3xl glass-strong p-8 sm:p-12">
            <Quote className="absolute right-8 top-8 h-16 w-16 text-brand-500/15" />

            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="mt-6 text-lg leading-relaxed text-slate-200 sm:text-xl">{t.text}</p>

                <div className="mt-8 flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} loading="lazy" className="h-14 w-14 rounded-full object-cover ring-2 ring-brand-400/30" />
                  <div>
                    <div className="font-bold text-white">{t.name}</div>
                    <div className="text-sm text-slate-400">{t.company}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full glass text-white transition-colors hover:bg-white/10"
              aria-label="قبلی"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDir(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-8 bg-gradient-to-l from-brand-500 to-cyanx-400' : 'w-2 bg-white/20'
                  }`}
                  aria-label={`نظر ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full glass text-white transition-colors hover:bg-white/10"
              aria-label="بعدی"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
