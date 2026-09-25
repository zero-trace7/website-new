// Shared metadata + JSON-LD builders used by BOTH the React <Seo> component
// (runtime, for users and JS-executing crawlers) and scripts/prerender.mjs
// (build time, for the static HTML crawlers get first). Keeping them here means
// the two never drift apart. Framework-agnostic: no DOM or node-only APIs.

import { SITE_URL, SCHOOL, absUrl } from '../config/site.js';
import { teacherSlug, teacherAlias } from './slug.js';

const DEFAULT_OG_IMAGE = absUrl('/school-icon.svg');

export function cleanText(text) {
  return String(text || '').replace(/\s+/g, ' ').trim();
}

export function truncate(text, max = 160) {
  const t = cleanText(text);
  if (t.length <= max) return t;
  return t.slice(0, max - 1).replace(/\s+\S*$/, '').trim() + '…';
}

// ── Static public pages ────────────────────────────────────────────
// Persian-first titles/descriptions. English appended to the site name in
// metadata aids bilingual discoverability without altering page content.
export const PAGE_META = {
  '/': {
    title: `${SCHOOL.nameFa} | ${SCHOOL.localityFa}`,
    description: SCHOOL.descriptionFa,
  },
  '/about': {
    title: `درباره ما | ${SCHOOL.nameFa}`,
    description: `درباره ${SCHOOL.nameFa} در ${SCHOOL.localityFa}؛ تاریخچه، اهداف و ارزش‌های مکتب.`,
  },
  '/programs': {
    title: `برنامه‌های آموزشی | ${SCHOOL.nameFa}`,
    description: `برنامه‌ها و رشته‌های آموزشی ${SCHOOL.nameFa}.`,
  },
  '/teachers': {
    title: `کادر آموزشی و استادان | ${SCHOOL.nameFa}`,
    description: `معرفی استادان و کادر آموزشی ${SCHOOL.nameFa} در ${SCHOOL.localityFa}.`,
  },
  '/news': {
    title: `اخبار | ${SCHOOL.nameFa}`,
    description: `تازه‌ترین اخبار و اطلاعیه‌های ${SCHOOL.nameFa}.`,
  },
  '/gallery': {
    title: `گالری تصاویر | ${SCHOOL.nameFa}`,
    description: `گالری تصاویر ${SCHOOL.nameFa}.`,
  },
  '/admissions': {
    title: `ثبت‌نام و پذیرش | ${SCHOOL.nameFa}`,
    description: `اطلاعات ثبت‌نام و پذیرش در ${SCHOOL.nameFa}.`,
  },
  '/contact': {
    title: `تماس با ما | ${SCHOOL.nameFa}`,
    description: `راه‌های تماس با ${SCHOOL.nameFa} در ${SCHOOL.localityFa}.`,
  },
  '/events': {
    title: `رویدادها | ${SCHOOL.nameFa}`,
    description: `رویدادها و برنامه‌های ${SCHOOL.nameFa}.`,
  },
};

export function pageSeo(pathname) {
  const key = pathname.replace(/\/+$/, '') || '/';
  const meta = PAGE_META[key] || PAGE_META['/'];
  return {
    title: meta.title,
    description: meta.description,
    canonical: absUrl(key),
    image: DEFAULT_OG_IMAGE,
    type: key === '/' ? 'website' : 'website',
    jsonLd: key === '/' ? [organizationJsonLd(), websiteJsonLd()] : [],
  };
}

// ── Structured data: the school ─────────────────────────────────────
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'HighSchool'],
    name: SCHOOL.nameFa,
    alternateName: [SCHOOL.nameEn, SCHOOL.shortFa],
    url: SITE_URL,
    logo: DEFAULT_OG_IMAGE,
    description: SCHOOL.descriptionFa,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SCHOOL.localityEn,
      addressRegion: SCHOOL.regionEn,
      addressCountry: 'AF',
    },
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SCHOOL.nameFa,
    alternateName: SCHOOL.nameEn,
    url: SITE_URL,
    inLanguage: 'fa',
  };
}

// ── Structured data + metadata: a teacher ───────────────────────────
export function teacherSeo(teacher) {
  const slug = teacherSlug(teacher);
  const canonical = absUrl(`/teachers/${slug}`);
  const name = teacher.name || '';
  const alias = teacherAlias(teacher);
  const subject = teacher.subject || '';
  const bio = cleanText(teacher.bio || teacher.bioEn || '');
  const image = teacher.image || DEFAULT_OG_IMAGE;

  const jobTitle = subject ? `معلم ${subject}` : 'معلم';
  const base = subject
    ? `${name} — ${jobTitle} در ${SCHOOL.nameFa}.`
    : `${name} — ${SCHOOL.nameFa}.`;
  const description = truncate(bio ? `${base} ${bio}` : base, 200);

  const keywords = [
    name,
    alias,
    subject && jobTitle,
    `${name} ${SCHOOL.shortFa}`,
    SCHOOL.nameFa,
    SCHOOL.nameEn,
  ].filter(Boolean);

  const person = {
    '@type': 'Person',
    name,
    url: canonical,
    worksFor: {
      '@type': 'EducationalOrganization',
      name: SCHOOL.nameFa,
      url: SITE_URL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: SCHOOL.localityEn,
        addressRegion: SCHOOL.regionEn,
        addressCountry: 'AF',
      },
    },
  };
  person.affiliation = { '@type': 'EducationalOrganization', name: SCHOOL.nameFa, url: SITE_URL };
  if (alias) person.alternateName = alias;
  if (subject) {
    person.jobTitle = jobTitle;
    person.knowsAbout = subject;
  }
  if (bio) person.description = bio;
  if (teacher.image) person.image = teacher.image;
  if (teacher.email) person.email = teacher.email;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: canonical,
    inLanguage: 'fa',
    mainEntity: person,
  };

  return {
    slug,
    canonical,
    name,
    alias,
    subject,
    jobTitle,
    title: `${name} | ${SCHOOL.nameFa}`,
    description,
    keywords,
    image,
    type: 'profile',
    jsonLd: [jsonLd],
  };
}
