import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Tag, Clock, ArrowRight, ArrowLeft, Newspaper } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import Seo from '../components/Seo.jsx';
import { useApi } from '../hooks/useApi.js';
import { findNewsDefault } from '../data/newsDefaults.js';
import { absUrl, SCHOOL } from '../config/site.js';
import { truncate, cleanText } from '../utils/seo.js';

export default function NewsArticle() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === 'fa';
  const BackArrow = isFa ? ArrowRight : ArrowLeft;
  const { id } = useParams();

  const { data, loading } = useApi(`/api/news/${id}`, [id]);

  // Fall back to bundled demo content when the API has no such article
  // (e.g. backend offline). Only used if the request did not return data.
  const item = data || findNewsDefault(id);

  const BackButton = (
    <Link to="/news" className="btn-ghost inline-flex btn-sm">
      <BackArrow className="w-4 h-4" />
      {t('news.backToNews')}
    </Link>
  );

  if (loading) {
    return (
      <div className="section">
        <div className="container flex justify-center py-20">
          <div className="w-10 h-10 border-[3px] border-primary-200 dark:border-primary-500/30 border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="section">
        <Seo title={`${t('news.notFoundTitle')} | ${SCHOOL.nameFa}`} noindex lang={i18n.language} />
        <div className="container max-w-xl text-center py-16">
          <div className="w-16 h-16 mx-auto mb-6 bg-surface-sunken rounded-2xl flex items-center justify-center">
            <Newspaper className="w-7 h-7 text-body-faint" />
          </div>
          <h1 className="text-2xl font-bold text-body-strong mb-2">{t('news.notFoundTitle')}</h1>
          <p className="text-body-muted mb-8 leading-relaxed">{t('news.notFoundDesc')}</p>
          {BackButton}
        </div>
      </div>
    );
  }

  const title = isFa ? item.title : item.titleEn || item.title;
  const category = isFa ? item.category : item.categoryEn || item.category;
  const content = isFa
    ? (item.content || item.excerpt || '')
    : (item.contentEn || item.content || item.excerptEn || item.excerpt || '');
  const paragraphs = String(content).split(/\n+/).filter((p) => p.trim());

  const canonical = absUrl(`/news/${id}`);
  const description = truncate(
    (isFa ? item.excerpt : item.excerptEn || item.excerpt) || content,
    200,
  );
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: cleanText(title).slice(0, 110),
    description,
    url: canonical,
    inLanguage: isFa ? 'fa' : 'en',
    ...(item.image ? { image: item.image } : {}),
    ...(item.publishDate ? { datePublished: new Date(item.publishDate).toISOString() } : {}),
    ...(item.updatedAt ? { dateModified: new Date(item.updatedAt).toISOString() } : {}),
    publisher: { '@type': 'Organization', name: SCHOOL.nameFa, url: absUrl('/') },
    mainEntityOfPage: canonical,
  };

  return (
    <div className="section">
      <Seo
        title={`${title} | ${SCHOOL.nameFa}`}
        description={description}
        canonical={canonical}
        image={item.image}
        type="article"
        jsonLd={[articleJsonLd]}
        lang={i18n.language}
      />
      <article className="container max-w-3xl">
        <div className="mb-6">{BackButton}</div>

        <Reveal>
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            {category && (
              <span className="inline-flex items-center gap-1 text-2xs font-semibold text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-500/15 px-2.5 py-1 rounded-full">
                <Tag className="w-3 h-3" />
                {category}
              </span>
            )}
            {item.publishDate && (
              <span className="inline-flex items-center gap-1 text-2xs text-body-muted">
                <Clock className="w-3 h-3" />
                {new Date(item.publishDate).toLocaleDateString(isFa ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-body-strong tracking-tight leading-tight mb-6">
            {title}
          </h1>

          {item.image && (
            <div className="rounded-2xl overflow-hidden mb-8 shadow-elevation-2">
              <img src={item.image} alt={title} className="w-full max-h-[420px] object-cover" />
            </div>
          )}

          <div className="prose-article space-y-4">
            {paragraphs.length > 0 ? (
              paragraphs.map((p, i) => (
                <p key={i} className="text-body leading-relaxed text-[15px]">{p}</p>
              ))
            ) : (
              <p className="text-body-muted">{isFa ? item.excerpt : item.excerptEn || item.excerpt}</p>
            )}
          </div>
        </Reveal>

        <div className="mt-10 pt-6 border-t border-border-subtle">{BackButton}</div>
      </article>
    </div>
  );
}
