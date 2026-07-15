import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { Target, Eye, Rocket, Users } from 'lucide-react';
import { Reveal } from './Reveal';

const STATS = [
  { value: 50, suffix: '+', label: 'پروژه موفق' },
  { value: 20, suffix: '+', label: 'مشتری سازمانی' },
  { value: 5, suffix: '+', label: 'سال تجربه' },
  { value: 15, suffix: '+', label: 'متخصص' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 2000, bounce: 0 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionVal.set(value);
  }, [inView, value, motionVal]);

  useEffect(() => {
    return spring.on('change', (v) => setDisplay(Math.round(v)));
  }, [spring]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

const PILLARS = [
  { icon: Target, title: 'ماموریت ما', text: 'توانمندسازی کسب‌وکارها با فناوری‌های نوین برای رسیدن به بالاترین سطح بهره‌وری.' },
  { icon: Eye, title: 'چشم‌انداز', text: 'تبدیل شدن به معتبرترین شریک فناوری در منطقه خاورمیانه تا سال ۲۰۳۰.' },
  { icon: Rocket, title: 'ارزش‌های ما', text: 'تعهد به کیفیت، نوآوری مستمر و صداقت در تمام مراحل همکاری با مشتریان.' },
];

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Right - text (RTL) */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <span className="inline-flex w-fit items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-medium text-brand-300">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse" />
                درباره آرمان دیجیتال
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl text-balance">
                شریک فناوری شما در مسیر <span className="gradient-text">رشد و نوآوری</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-base leading-relaxed text-slate-400 sm:text-lg">
                آرمان دیجیتال از سال ۱۳۹۸ با هدف ارائه راهکارهای فناورانه به کسب‌وکارهای ایرانی آغاز به کار کرد. ما تیمی از متخصصان
                حوزه هوش مصنوعی، مهندسی نرم‌افزار و طراحی محصول را گرد هم آورده‌ایم تاソلوشن‌هایی واقعی و اثربخش برای چالش‌های کسب‌وکار شما
                بسازیم.
              </p>
            </Reveal>

            <div className="mt-2 flex flex-col gap-4">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={0.3 + i * 0.1}>
                  <div className="flex items-start gap-4 rounded-2xl glass p-5 card-hover">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyanx-500/20 ring-1 ring-white/10">
                      <p.icon className="h-6 w-6 text-brand-300" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Left - stats grid */}
          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-5">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className={`relative overflow-hidden rounded-3xl glass-strong p-8 text-center card-hover ${
                    i % 2 === 0 ? 'sm:translate-y-6' : ''
                  }`}
                >
                  <div className="absolute -top-8 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
                  <div className="relative">
                    <div className="text-4xl font-bold gradient-text sm:text-5xl">
                      <Counter value={s.value} suffix={s.suffix} />
                    </div>
                    <div className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-400">
                      <Users className="h-4 w-4 text-cyanx-400" />
                      {s.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
