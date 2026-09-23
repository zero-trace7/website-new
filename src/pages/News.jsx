import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Tag, ArrowRight, ArrowLeft, Clock } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { useApi } from '../hooks/useApi.js';
import { newsDefaults } from '../data/newsDefaults.js';

export default function News() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === 'fa';
  const Arrow = isFa ? ArrowLeft : ArrowRight;
  const { data: news, loading } = useApi('/api/news?limit=20');

  const list = (news && news.length > 0) ? news : newsDefaults;

  return (
    <div>
      <div className="page-hero">
        <div className="relative">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-blue-300 mb-4">
            {isFa ? 'اخبار و اطلاعیه‌ها' : 'News & Updates'}
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">{t('news.title')}</h1>
          <p className="text-lg text-blue-200/80 max-w-lg mx-auto leading-relaxed">{t('news.subtitle')}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-[3px] border-primary-200 dark:border-primary-500/30 border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin" />
            </div>
          ) : list.length === 0 ? (
            <p className="text-center text-body-muted py-20">{t('news.noNews')}</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {list.map((item, idx) => (
                <Reveal key={item._id} delay={Math.min(idx * 0.05, 0.3)} className="h-full">
                <Link
                  to={`/news/${item._id}`}
                  className="card overflow-hidden h-full flex flex-col group transition-all duration-300 hover:-translate-y-1"
                >
                  {item.image ? (
                    <div className="h-52 overflow-hidden">
                      <img src={item.image} alt="" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                    </div>
                  ) : (
                    <div className="h-52 bg-gradient-to-br from-primary-50 via-blue-50 to-indigo-100 dark:from-primary-500/10 dark:via-primary-600/10 dark:to-indigo-500/10 flex items-center justify-center">
                      <div className="w-16 h-16 bg-surface-raised border border-border-subtle rounded-2xl flex items-center justify-center shadow-sm">
                        <span className="text-2xl">📰</span>
                      </div>
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <span className="inline-flex items-center gap-1 text-2xs font-semibold text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-500/15 px-2.5 py-1 rounded-full">
                        <Tag className="w-3 h-3" />
                        {isFa ? item.category : item.categoryEn || item.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-2xs text-body-muted">
                        <Clock className="w-3 h-3" />
                        {new Date(item.publishDate).toLocaleDateString(isFa ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-body-strong mb-2 line-clamp-2 leading-snug">
                      {isFa ? item.title : item.titleEn || item.title}
                    </h3>
                    <p className="text-body-muted text-sm line-clamp-3 mb-4 leading-relaxed">
                      {isFa ? item.excerpt : item.excerptEn || item.excerpt}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 text-primary-600 dark:text-primary-300 font-semibold text-sm group-hover:gap-2 transition-all">
                      {t('news.readMore')} <Arrow className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
