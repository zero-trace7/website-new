import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from './Seo.jsx';
import { pageSeo, PAGE_META } from '../utils/seo.js';

// Applies per-route metadata for the known static public pages. Pages that
// manage their own <Seo/> (teacher list/profiles, news article) are skipped so
// there is exactly one source of head tags per route.
const OWN_SEO = new Set(['/teachers']);

export default function RouteSeo() {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const key = pathname.replace(/\/+$/, '') || '/';

  // Dynamic routes (/teachers/:slug, /news/:id) aren't in PAGE_META — those
  // pages set their own SEO. Admin routes get none here.
  if (OWN_SEO.has(key) || !(key in PAGE_META)) return null;

  const seo = pageSeo(key);
  return (
    <Seo
      title={seo.title}
      description={seo.description}
      canonical={seo.canonical}
      image={seo.image}
      type={seo.type}
      jsonLd={seo.jsonLd}
      lang={i18n.language}
    />
  );
}
