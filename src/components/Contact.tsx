import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Reveal } from './Reveal';
import { GradientOrbs } from './GradientOrbs';

const SERVICE_OPTIONS = [
  'هوش مصنوعی و اتوماسیون',
  'طراحی و توسعه نرم‌افزار',
  'مشاوره تحول دیجیتال',
  'طراحی تجربه کاربری',
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const initial: FormState = { name: '', email: '', phone: '', service: '', message: '' };

export function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = 'نام خود را وارد کنید';
    if (!form.email.trim()) e.email = 'ایمیل خود را وارد کنید';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'ایمیل معتبر نیست';
    if (!form.phone.trim()) e.phone = 'شماره تماس را وارد کنید';
    else if (!/^0\d{10}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'شماره تماس معتبر نیست';
    if (!form.service) e.service = 'نوع خدمات را انتخاب کنید';
    if (!form.message.trim()) e.message = 'توضیحات پروژه را وارد کنید';
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm(initial);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  const update = (k: keyof FormState, v: string) => {
    setForm((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const inputCls = (field: keyof FormState) =>
    `w-full rounded-2xl bg-white/5 px-5 py-3.5 text-white placeholder:text-slate-500 ring-1 transition-all focus:outline-none focus:ring-2 ${
      errors[field] ? 'ring-red-400/60 focus:ring-red-400' : 'ring-white/10 focus:ring-brand-400/60'
    }`;

  const CONTACT_INFO = [
    { icon: Mail, label: 'ایمیل', value: 'info@armandigital.ir' },
    { icon: Phone, label: 'تلفن تماس', value: '۰۲۱-۸۸۸۸۸۸۸۸' },
    { icon: MapPin, label: 'آدرس', value: 'تهران، خیابان ولیعصر، برج آرمان' },
    { icon: Clock, label: 'ساعات کاری', value: 'شنبه تا پنجشنبه، ۹ تا ۱۸' },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-24 lg:py-32">
      <GradientOrbs />
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Right - info (RTL) */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <span className="inline-flex w-fit items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-medium text-brand-300">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse" />
                تماس با ما
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl text-balance">
                آماده شروع یک <span className="gradient-text">پروژه جدید</span> هستید؟
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-base leading-relaxed text-slate-400 sm:text-lg">
                فرم را پر کنید تا کارشناسان ما در کوتاه‌ترین زمان ممکن با شما تماس بگیرند. مشاوره اولیه رایگان است.
              </p>
            </Reveal>

            <div className="mt-2 grid gap-4 sm:grid-cols-2">
              {CONTACT_INFO.map((c, i) => (
                <Reveal key={c.label} delay={0.3 + i * 0.08}>
                  <div className="flex items-start gap-3 rounded-2xl glass p-5 card-hover">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyanx-500/20 ring-1 ring-white/10">
                      <c.icon className="h-5 w-5 text-brand-300" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">{c.label}</div>
                      <div className="mt-0.5 text-sm font-medium text-white" dir="ltr">{c.value}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Left - form */}
          <Reveal delay={0.2}>
            <form onSubmit={handleSubmit} className="relative rounded-3xl glass-strong p-7 sm:p-9" noValidate>
              <div className="grid gap-5">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-300">نام و نام خانوادگی</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="مثال: علی رضایی"
                    className={inputCls('name')}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-300">ایمیل</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder="example@mail.com"
                      dir="ltr"
                      className={inputCls('email')}
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-300">شماره تماس</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                      dir="ltr"
                      className={inputCls('phone')}
                    />
                    {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-300">نوع خدمات</label>
                  <select
                    value={form.service}
                    onChange={(e) => update('service', e.target.value)}
                    className={`${inputCls('service')} appearance-none bg-ink-800`}
                  >
                    <option value="" disabled>یک گزینه را انتخاب کنید</option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s} className="bg-ink-800 text-white">{s}</option>
                    ))}
                  </select>
                  {errors.service && <p className="mt-1.5 text-xs text-red-400">{errors.service}</p>}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-300">توضیحات پروژه</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    rows={4}
                    placeholder="درباره پروژه و نیازهای خود توضیح دهید..."
                    className={`${inputCls('message')} resize-none`}
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileTap={{ scale: 0.98 }}
                  className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-l from-brand-600 to-cyanx-500 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-600/30 transition-all hover:-translate-y-0.5 hover:shadow-brand-600/50 disabled:opacity-70"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-l from-cyanx-400 to-brand-400 transition-transform duration-500 group-hover:translate-x-0" />
                  <span className="relative z-10 flex items-center gap-2">
                    {loading ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white"
                        />
                        در حال ارسال...
                      </>
                    ) : (
                      <>
                        ارسال درخواست
                        <Send className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                      </>
                    )}
                  </span>
                </motion.button>
              </div>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-ink-900/95 backdrop-blur-sm"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 12 }}
                      className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyanx-500"
                    >
                      <CheckCircle2 className="h-10 w-10 text-white" />
                    </motion.div>
                    <p className="mt-5 text-xl font-bold text-white">درخواست شما ارسال شد!</p>
                    <p className="mt-2 text-sm text-slate-400">به‌زودی با شما تماس می‌گیریم.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
