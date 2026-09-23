import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageSquare } from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import { useApi } from '../hooks/useApi.js';

function InfoTile({ icon: Icon, label, value, color }) {
  return (
    <div className="card p-4 flex items-start gap-4">
      <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <p className="text-2xs text-body-muted font-medium mb-0.5">{label}</p>
        <p className="text-body-strong font-semibold text-sm break-words">{value}</p>
      </div>
    </div>
  );
}

export default function Contact() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === 'fa';
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const { data: content } = useApi('/api/content/contact');

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const get = (key) => {
    if (!content || !content[key]) return null;
    return isFa ? content[key]?.value : content[key]?.valueEn || content[key]?.value;
  };

  const onSubmit = async () => {
    setSending(true);
    await new Promise(r => setTimeout(r, 1200));
    setSent(true);
    setSending(false);
    reset();
    setTimeout(() => setSent(false), 5000);
  };

  const info = [
    {
      icon: MapPin,
      label: t('contact.address'),
      value: get('address') || (isFa ? 'دشت برچی، ناحیه ۱۳، غرب کابل، افغانستان' : 'Dasht-e Barchi, District 13, West Kabul, Afghanistan'),
      color: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300',
    },
    {
      icon: Phone,
      label: isFa ? 'تلفن' : 'Phone',
      value: get('phone') || '+93 70 000 0000',
      color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300',
    },
    {
      icon: Mail,
      label: isFa ? 'ایمیل' : 'Email',
      value: get('email') || 'info@arshs.edu.af',
      color: 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300',
    },
    {
      icon: Clock,
      label: t('contact.workingHours'),
      value: get('hours') || (isFa ? 'شنبه تا چهارشنبه: ۸ صبح - ۴ بعد از ظهر' : 'Sat–Wed: 8 AM – 4 PM'),
      color: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300',
    },
  ];

  return (
    <div>
      <div className="page-hero">
        <div className="relative">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-blue-300 mb-4">
            {isFa ? 'تماس با ما' : 'Get in Touch'}
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">{t('contact.title')}</h1>
          <p className="text-lg text-blue-200/80 max-w-lg mx-auto leading-relaxed">{t('contact.subtitle')}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Info column */}
            <div className="lg:col-span-2 space-y-3">
              <SectionTitle title={isFa ? 'اطلاعات تماس' : 'Contact Info'} center={false} />
              {info.map((item) => (
                <InfoTile key={item.label} {...item} />
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="card p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-primary-50 dark:bg-primary-500/15 rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-primary-600 dark:text-primary-300" />
                  </div>
                  <h2 className="text-lg font-bold text-body-strong">
                    {isFa ? 'ارسال پیام' : 'Send a Message'}
                  </h2>
                </div>

                {sent && (
                  <div className="mb-6 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 rounded-xl p-4 flex items-center gap-3 text-emerald-700 dark:text-emerald-200 text-sm">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    {t('contact.success')}
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">{t('contact.name')}</label>
                      <input
                        {...register('name', { required: true })}
                        className={`form-input ${errors.name ? 'error' : ''}`}
                        placeholder={isFa ? 'نام خود را وارد کنید' : 'Your name'}
                      />
                    </div>
                    <div>
                      <label className="form-label">{t('contact.email')}</label>
                      <input
                        {...register('email', { required: true })}
                        type="email"
                        className={`form-input ${errors.email ? 'error' : ''}`}
                        placeholder="email@example.com"
                        dir="ltr"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">{t('contact.phone')}</label>
                    <input
                      {...register('phone')}
                      className="form-input"
                      placeholder="+93 70 000 0000"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="form-label">{t('contact.message')}</label>
                    <textarea
                      {...register('message', { required: true })}
                      rows={5}
                      className={`form-input resize-none ${errors.message ? 'error' : ''}`}
                      placeholder={isFa ? 'پیام خود را بنویسید...' : 'Write your message...'}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary w-full !py-3 disabled:opacity-60"
                  >
                    {sending ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {t('contact.send')}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
