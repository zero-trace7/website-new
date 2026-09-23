import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, MapPin, Clock } from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import { useApi } from '../hooks/useApi.js';

const colorAccent = (i) => ['border-l-blue-500', 'border-l-violet-500', 'border-l-emerald-500', 'border-l-amber-500'][i % 4];
const colorBadge = (i) => ['bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 'bg-amber-500'][i % 4];

export default function Events() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === 'fa';
  const [tab, setTab] = useState('upcoming');
  const { data: events, loading } = useApi('/api/events');

  const defaults = [
    { _id: '1', title: 'جشن آغاز سال تحصیلی', titleEn: 'Back to School Celebration', description: 'مراسم خوشامدگویی به دانش‌آموزان جدید با حضور والدین و کادر آموزشی', descriptionEn: 'Welcome ceremony for new students with parents and faculty', date: new Date(Date.now() + 7 * 86400000), location: 'سالن اصلی', locationEn: 'Main Hall' },
    { _id: '2', title: 'نمایشگاه علوم', titleEn: 'Science Exhibition', description: 'نمایش پروژه‌های علمی دانش‌آموزان پایه‌های ۷ تا ۱۲', descriptionEn: 'Science project showcase by grade 7-12 students', date: new Date(Date.now() + 14 * 86400000), location: 'آزمایشگاه', locationEn: 'Laboratory' },
    { _id: '3', title: 'مسابقات ورزشی بین کلاسی', titleEn: 'Inter-class Sports', description: 'مسابقات فوتبال و والیبال بین کلاس‌های مختلف', descriptionEn: 'Football and volleyball competitions between classes', date: new Date(Date.now() - 7 * 86400000), location: 'زمین ورزشی', locationEn: 'Sports Field' },
  ];

  const list = (events && events.length > 0) ? events : defaults;
  const now = new Date();
  const upcoming = list.filter(e => new Date(e.date) >= now);
  const past = list.filter(e => new Date(e.date) < now);
  const shown = tab === 'upcoming' ? upcoming : past;

  return (
    <div>
      <div className="page-hero">
        <div className="relative">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-blue-300 mb-4">
            {isFa ? 'رویدادها' : 'Events'}
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">{t('events.title')}</h1>
          <p className="text-lg text-blue-200/80 max-w-lg mx-auto leading-relaxed">{t('events.subtitle')}</p>
        </div>
      </div>

      <section className="section">
        <div className="container max-w-4xl">
          {/* Tabs */}
          <div className="flex gap-1 bg-surface-sunken dark:bg-surface-raised/50 rounded-xl p-1 mb-10 max-w-xs mx-auto border border-border-subtle/50">
            {['upcoming', 'past'].map(tabKey => (
              <button
                key={tabKey}
                onClick={() => setTab(tabKey)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  tab === tabKey
                    ? 'bg-surface-raised text-primary-700 dark:text-primary-300 shadow-sm'
                    : 'text-body-muted hover:text-body'
                }`}
              >
                {t(`events.${tabKey}`)}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-[3px] border-primary-200 dark:border-primary-500/30 border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin" />
            </div>
          ) : shown.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-surface-sunken rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-7 h-7 text-body-faint" />
              </div>
              <p className="text-body-muted">{t('events.noEvents')}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {shown.map((ev, idx) => {
                const date = new Date(ev.date);
                const day = date.toLocaleDateString(isFa ? 'fa-IR' : 'en-US', { day: 'numeric' });
                const month = date.toLocaleDateString(isFa ? 'fa-IR' : 'en-US', { month: 'short' });
                return (
                  <div key={ev._id} className={`card p-5 md:p-6 flex flex-col sm:flex-row gap-5 border-l-[3px] ${colorAccent(idx)} transition-all duration-300 hover:-translate-x-0.5 rtl:hover:translate-x-0.5`}>
                    {/* Date badge */}
                    <div className={`${colorBadge(idx)} rounded-xl p-3 text-center text-white min-w-[60px] h-fit`}>
                      <p className="text-xl font-black leading-none">{day}</p>
                      <p className="text-2xs font-medium mt-0.5 opacity-80">{month}</p>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-primary-900 dark:text-body-strong mb-1">
                        {isFa ? ev.title : ev.titleEn || ev.title}
                      </h3>
                      <p className="text-body-muted text-sm mb-3 line-clamp-2 leading-relaxed">
                        {isFa ? ev.description : ev.descriptionEn || ev.description}
                      </p>
                      <div className="flex flex-wrap gap-4 text-xs text-body-faint">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {date.toLocaleTimeString(isFa ? 'fa-IR' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {(ev.location || ev.locationEn) && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {isFa ? ev.location : ev.locationEn || ev.location}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Image thumbnail */}
                    {ev.image && (
                      <div className="hidden sm:block w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={ev.image} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
