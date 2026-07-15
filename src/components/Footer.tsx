import { Sparkles, Mail, Phone, MapPin, Linkedin, Twitter, Instagram, ArrowUp } from 'lucide-react';

const NAV = [
  { label: 'خانه', href: '#home' },
  { label: 'خدمات', href: '#services' },
  { label: 'درباره ما', href: '#about' },
  { label: 'پروژه‌ها', href: '#portfolio' },
  { label: 'تماس با ما', href: '#contact' },
];

const SERVICES = [
  'هوش مصنوعی و اتوماسیون',
  'طراحی و توسعه نرم‌افزار',
  'مشاوره تحول دیجیتال',
  'طراحی تجربه کاربری',
];

const SOCIAL = [
  { icon: Linkedin, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Instagram, href: '#' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 pt-20 pb-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-brand-500/40 to-transparent" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-brand-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyanx-500 glow-purple">
                <Sparkles className="h-5 w-5 text-white" />
              </span>
              <span className="text-lg font-bold text-white">
                آرمان<span className="gradient-text"> دیجیتال</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              شرکت فناوری و تحول دیجیتال آرمان با ارائه راهکارهای هوشمند مبتنی بر هوش مصنوعی و نرم‌افزار، همراه کسب‌وکار شما در مسیر رشد است.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white">دسترسی سریع</h4>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-sm text-slate-400 transition-colors hover:text-brand-300">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white">خدمات</h4>
            <ul className="mt-5 flex flex-col gap-3">
              {SERVICES.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-sm text-slate-400 transition-colors hover:text-brand-300">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white">اطلاعات تماس</h4>
            <ul className="mt-5 flex flex-col gap-4">
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="h-4 w-4 text-brand-300" />
                <span dir="ltr">info@armandigital.ir</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone className="h-4 w-4 text-brand-300" />
                <span dir="ltr">۰۲۱-۸۸۸۸۸۸۸۸</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span>تهران، خیابان ولیعصر، برج آرمان، طبقه ۸</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © ۱۴۰۳ آرمان دیجیتال. تمامی حقوق محفوظ است.
          </p>
          <a
            href="#home"
            className="flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            بازگشت به بالا
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
