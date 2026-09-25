// Central site configuration used by both the React app and the build-time
// prerender script. Keep this framework-agnostic (no browser/node-only APIs)
// so it can be imported from Vite and from scripts/prerender.mjs alike.

// Production URL used for canonical links, Open Graph, sitemap and robots.
// Override at build time with VITE_SITE_URL (or SITE_URL for the node script).
const fromEnv =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SITE_URL) ||
  (typeof process !== 'undefined' && process.env && (process.env.VITE_SITE_URL || process.env.SITE_URL)) ||
  '';

export const SITE_URL = (fromEnv || 'https://website-new-three-tan.vercel.app').replace(/\/+$/, '');

export const SCHOOL = {
  nameFa: 'لیسه عالی عبدالرحیم شهید',
  nameEn: 'Abdul Rahim Shahid High School',
  shortFa: 'لیسه عبدالرحیم شهید',
  localityFa: 'دشت برچی، غرب کابل',
  localityEn: 'Dasht-e-Barchi, West Kabul',
  regionEn: 'Kabul',
  countryFa: 'افغانستان',
  countryEn: 'Afghanistan',
  descriptionFa:
    'لیسه عالی عبدالرحیم شهید در دشت برچی، غرب کابل — معلومات رسمی مکتب، کادر آموزشی، برنامه‌ها و اخبار.',
  descriptionEn:
    'Abdul Rahim Shahid High School in Dasht-e-Barchi, West Kabul — official information about the school, its faculty, programs and news.',
};

// Absolute URL helper.
export function absUrl(path = '/') {
  if (/^https?:\/\//i.test(path)) return path;
  return SITE_URL + (path.startsWith('/') ? path : '/' + path);
}
