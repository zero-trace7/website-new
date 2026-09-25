import { useEffect } from 'react';
import { SCHOOL } from '../config/site.js';

// Lightweight document-head manager. No extra dependency (react-helmet etc.):
// it upserts the tags we care about and removes the previous route's managed
// tags on every change so nothing leaks between pages. This drives metadata for
// real users and for JS-executing crawlers; the prerender script writes the
// same tags into the initial HTML for crawlers that don't run JS.
export default function Seo({
  title,
  description,
  canonical,
  image,
  type = 'website',
  keywords = [],
  jsonLd = [],
  lang = 'fa',
  noindex = false,
}) {
  useEffect(() => {
    const head = document.head;
    if (title) document.title = title;

    // Clear tags managed by a previous render.
    head.querySelectorAll('[data-seo-managed]').forEach((n) => n.remove());

    const add = (tag, attrs, text) => {
      const el = document.createElement(tag);
      Object.entries(attrs).forEach(([k, v]) => v != null && el.setAttribute(k, v));
      el.setAttribute('data-seo-managed', '');
      if (text != null) el.textContent = text;
      head.appendChild(el);
    };

    if (description) add('meta', { name: 'description', content: description });
    if (keywords && keywords.length) add('meta', { name: 'keywords', content: keywords.join(', ') });
    add('meta', { name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow' });
    if (canonical) add('link', { rel: 'canonical', href: canonical });

    // Open Graph
    add('meta', { property: 'og:type', content: type });
    if (title) add('meta', { property: 'og:title', content: title });
    if (description) add('meta', { property: 'og:description', content: description });
    if (canonical) add('meta', { property: 'og:url', content: canonical });
    if (image) add('meta', { property: 'og:image', content: image });
    add('meta', { property: 'og:site_name', content: SCHOOL.nameFa });
    add('meta', { property: 'og:locale', content: lang === 'fa' ? 'fa_AF' : 'en_US' });

    // Twitter / X
    add('meta', { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' });
    if (title) add('meta', { name: 'twitter:title', content: title });
    if (description) add('meta', { name: 'twitter:description', content: description });
    if (image) add('meta', { name: 'twitter:image', content: image });

    // Structured data
    (jsonLd || []).forEach((obj) => {
      if (obj) add('script', { type: 'application/ld+json' }, JSON.stringify(obj));
    });

    if (lang) {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    }
  }, [
    title,
    description,
    canonical,
    image,
    type,
    noindex,
    lang,
    JSON.stringify(keywords),
    JSON.stringify(jsonLd),
  ]);

  return null;
}
