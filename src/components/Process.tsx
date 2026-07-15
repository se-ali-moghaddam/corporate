import { Search, PenTool, Code2, Gauge, Rocket } from 'lucide-react';
import { SectionHeading } from './ui';
import { Reveal } from './Reveal';

const STEPS = [
  { num: '۰۱', icon: Search, title: 'تحلیل نیازها', desc: 'شناخت دقیق چالش‌ها و اهداف کسب‌وکار شما برای تعیین مسیر پروژه.' },
  { num: '۰۲', icon: PenTool, title: 'طراحی راهکار', desc: 'طراحی معماری و نقشه راه فنی متناسب با نیازهای سازمان شما.' },
  { num: '۰۳', icon: Code2, title: 'توسعه محصول', desc: 'پیاده‌سازی نرم‌افزار با چابک‌ترین روش‌ها و بازخورد مستمر در هر اسپرینت.' },
  { num: '۰۴', icon: Gauge, title: 'تست و بهینه‌سازی', desc: 'تست‌های جامع، رفع اشکال و بهینه‌سازی عملکرد پیش از تحویل نهایی.' },
  { num: '۰۵', icon: Rocket, title: 'تحویل و پشتیبانی', desc: 'تحویل محصول، آموزش تیم و پشتیبانی فنی مستمر پس از راه‌اندازی.' },
];

export function Process() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="فرآیند کار"
          title={<>از ایده تا <span className="gradient-text">تحویل محصول</span> در ۵ گام</>}
          description="روش‌شناسی مشخص و شفاف ما تضمین می‌کند پروژه شما در زمان و کیفیت مطلوب به نتیجه برسد."
        />

        <div className="relative mt-16">
          {/* vertical line (mobile) / horizontal line (desktop) */}
          <div className="absolute right-[27px] top-0 h-full w-px bg-gradient-to-b from-brand-500/40 via-cyanx-500/30 to-transparent lg:right-0 lg:left-0 lg:top-12 lg:h-px lg:w-full lg:bg-gradient-to-l" />

          <div className="flex flex-col gap-8 lg:flex-row lg:gap-4">
            {STEPS.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.1} className="relative flex flex-1 items-start gap-5 lg:flex-col lg:items-start lg:gap-4">
                {/* node */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl glass-strong ring-1 ring-brand-400/30 lg:mt-0">
                  <step.icon className="h-6 w-6 text-brand-300" />
                  <span className="absolute -top-2 -left-2 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-cyanx-500 text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <div className="lg:mt-6">
                  <span className="text-xs font-bold text-brand-400/60">{step.num}</span>
                  <h3 className="mt-1 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
