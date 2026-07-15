import { motion } from 'framer-motion';
import { ArrowLeft, Play, Sparkles, Cpu, Boxes, Workflow } from 'lucide-react';
import { GradientOrbs, GridBackground } from './GradientOrbs';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20">
      <GridBackground />
      <GradientOrbs />

      {/* Floating tech elements */}
      <motion.div
        className="absolute right-[8%] top-[22%] hidden lg:block"
        animate={{ y: [0, -20, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="glass flex h-20 w-20 items-center justify-center rounded-2xl glow-purple">
          <Cpu className="h-9 w-9 text-brand-300" />
        </div>
      </motion.div>
      <motion.div
        className="absolute left-[10%] top-[35%] hidden lg:block"
        animate={{ y: [0, 25, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="glass flex h-16 w-16 items-center justify-center rounded-2xl glow-cyan">
          <Boxes className="h-7 w-7 text-cyanx-300" />
        </div>
      </motion.div>
      <motion.div
        className="absolute left-[18%] bottom-[18%] hidden lg:block"
        animate={{ y: [0, -18, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <div className="glass flex h-14 w-14 items-center justify-center rounded-2xl">
          <Workflow className="h-6 w-6 text-brand-300" />
        </div>
      </motion.div>

      {/* Abstract 3D shapes */}
      <motion.div
        className="absolute right-[20%] bottom-[12%] hidden h-40 w-40 lg:block"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        <div className="h-full w-full rounded-3xl border border-brand-400/20 bg-gradient-to-br from-brand-500/10 to-cyanx-500/10 backdrop-blur-sm [transform:rotateX(60deg)]" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div variants={container} initial="hidden" animate="visible" className="flex flex-col items-center text-center">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full glass px-5 py-2 text-sm font-medium text-brand-300"
          >
            <Sparkles className="h-4 w-4" />
            شرکت فناوری و تحول دیجیتال
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-8 max-w-4xl text-4xl font-bold leading-[1.2] text-white sm:text-5xl md:text-6xl lg:text-7xl text-balance"
          >
            راهکارهای هوشمند برای
            <br />
            <span className="gradient-text">رشد کسب‌وکارهای آینده</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl"
          >
            ما با استفاده از هوش مصنوعی، فناوری‌های نوین و طراحی محصولات دیجیتال به کسب‌وکارها کمک می‌کنیم سریع‌تر رشد کنند.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-l from-brand-600 to-cyanx-500 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-600/30 transition-all hover:-translate-y-0.5 hover:shadow-brand-600/50"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-l from-cyanx-400 to-brand-400 transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative z-10">شروع همکاری</span>
              <ArrowLeft className="relative z-10 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </a>
            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-full glass px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/10 hover:-translate-y-0.5"
            >
              <Play className="h-4 w-4 text-cyanx-300" />
              مشاهده خدمات
            </a>
          </motion.div>

          {/* Trust strip */}
          <motion.div variants={item} className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              بیش از ۵۰ پروژه موفق
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyanx-400" />
              مشتریان سازمانی پیشرو
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-400" />
              پشتیبانی ۲۴ ساعته
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-950 to-transparent" />
    </section>
  );
}
