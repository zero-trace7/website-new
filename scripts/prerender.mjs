// Build-time prerendering / SEO injection.
//
// Runs AFTER `vite build`. It takes the built dist/index.html shell (which
// already references the correct hashed JS/CSS assets) and, for every public
// route, writes a static HTML file that contains:
//   • correct <title>, meta description, canonical, Open Graph, Twitter tags
//   • JSON-LD structured data (School, ProfilePage/Person, CollectionPage,
//     NewsArticle) matching what the React <Seo> component renders at runtime
//   • real, human-readable content in the initial HTML (teacher biographies,
//     headings, internal links) so crawlers that do NOT execute JavaScript can
//     read and index it
//   • a window.__SEO_BOOTSTRAP__ payload so the React app paints instantly
//
// Static hosting (Vercel) serves these files before the SPA fallback, so
// crawlers get fully-rendered HTML while users still get the live SPA (which
// re-fetches from the API for the freshest data).
//
// Data is fetched from a running deployment's API (SEO_DATA_URL, defaults to
// the production site). If the API is unreachable the build still succeeds —
// it just prerenders the static pages and a sitemap without per-teacher pages.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE_URL, SCHOOL, absUrl } from '../src/config/site.js';
import { teacherSlug } from '../src/utils/slug.js';
import {
  teacherSeo,
  pageSeo,
  organizationJsonLd,
  websiteJsonLd,
  PAGE_META,
  cleanText,
  truncate,
} from '../src/utils/seo.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, '..', 'dist');
const DATA_URL = (process.env.SEO_DATA_URL || SITE_URL).replace(/\/+$/, '');

// ── tiny HTML helpers ───────────────────────────────────────────────
const escapeHtml = (s) =>
  String(s ?? '')
    .split('&').join('&amp;')
    .split('<').join('&lt;')
    .split('>').join('&gt;')
    .split('"').join('&quot;')
    .split("'").join('&#39;');

const attr = (s) => escapeHtml(s);

// Serialize an object for safe embedding inside a <script> element. Uses
// String.fromCharCode for the backslash so there is no escape-sequence
// ambiguity in this source file.
const jsonForScript = (obj) => {
  const BS = String.fromCharCode(92); // "\"
  const LS = String.fromCharCode(0x2028);
  const PS = String.fromCharCode(0x2029);
  return JSON.stringify(obj)
    .split('<').join(BS + 'u003c')
    .split('>').join(BS + 'u003e')
    .split('&').join(BS + 'u0026')
    .split(LS).join(BS + 'u2028')
    .split(PS).join(BS + 'u2029');
};

const ldScript = (obj) =>
  `<script type="application/ld+json">${jsonForScript(obj)}</script>`;

const meta = (kind, key, content) =>
  content ? `<meta ${kind}="${attr(key)}" content="${attr(content)}" />` : '';

// Build the <head> tags for a page. Mirrors src/components/Seo.jsx exactly.
function buildHead({ title, description, canonical, image, type = 'website', keywords, jsonLd = [], lang = 'fa' }) {
  const tags = [];
  if (description) tags.push(meta('name', 'description', description));
  if (keywords && keywords.length) tags.push(meta('name', 'keywords', keywords.join(', ')));
  tags.push(meta('name', 'robots', 'index, follow'));
  if (canonical) {
    tags.push(`<link rel="canonical" href="${attr(canonical)}" />`);
    tags.push(`<link rel="alternate" hreflang="fa" href="${attr(canonical)}" />`);
    tags.push(`<link rel="alternate" hreflang="x-default" href="${attr(canonical)}" />`);
  }
  // Open Graph
  tags.push(meta('property', 'og:type', type));
  tags.push(meta('property', 'og:title', title));
  if (description) tags.push(meta('property', 'og:description', description));
  if (canonical) tags.push(meta('property', 'og:url', canonical));
  if (image) tags.push(meta('property', 'og:image', image));
  tags.push(meta('property', 'og:site_name', SCHOOL.nameFa));
  tags.push(meta('property', 'og:locale', lang === 'fa' ? 'fa_AF' : 'en_US'));
  // Twitter
  tags.push(meta('name', 'twitter:card', image ? 'summary_large_image' : 'summary'));
  tags.push(meta('name', 'twitter:title', title));
  if (description) tags.push(meta('name', 'twitter:description', description));
  if (image) tags.push(meta('name', 'twitter:image', image));
  // Structured data
  for (const obj of jsonLd) if (obj) tags.push(ldScript(obj));
  return tags.filter(Boolean).join('\n    ');
}

// ── template surgery ────────────────────────────────────────────────
function renderPage(template, { title, headTags, contentHtml, bootstrap }) {
  let html = template;

  // Title
  if (title) {
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  }
  // Drop the static description meta from index.html (we inject our own).
  html = html.replace(/\s*<meta\s+name="description"[^>]*>/i, '');

  // Inject head tags before </head>.
  if (headTags) html = html.replace(/<\/head>/i, `    ${headTags}\n  </head>`);

  // Inject server-rendered content into the root container. React (createRoot)
  // replaces these children on mount, so users get the interactive version.
  if (contentHtml) {
    html = html.replace(/<div id="root">\s*<\/div>/i, `<div id="root">${contentHtml}</div>`);
  }

  // Bootstrap data — a classic (non-module) inline script runs before the
  // deferred module bundle, so the app can read it on first paint.
  if (bootstrap) {
    const b = `<script>window.__SEO_BOOTSTRAP__=${jsonForScript(bootstrap)};</script>`;
    html = html.replace(/<script type="module"/i, `${b}\n    <script type="module"`);
  }
  return html;
}

async function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  const outPath = clean ? join(DIST, clean, 'index.html') : join(DIST, 'index.html');
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, html, 'utf8');
  return outPath;
}

// ── content blocks (non-JS crawler fallback) ────────────────────────
const bioParagraphs = (bio) =>
  String(bio || '')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('\n');

function teacherContent(teacher, seo, others) {
  const imgAlt = `${teacher.name}${teacher.subject ? ' — معلم ' + teacher.subject : ''} — ${SCHOOL.nameFa}`;
  const img = teacher.image
    ? `<img src="${attr(teacher.image)}" alt="${attr(imgAlt)}" width="160" height="160" />`
    : '';
  const alias = seo.alias ? `<p dir="ltr">${escapeHtml(seo.alias)}</p>` : '';
  const subject = teacher.subject
    ? `<p>${escapeHtml('معلم ' + teacher.subject + ' در ' + SCHOOL.nameFa)}</p>`
    : '';
  const exp = teacher.experience > 0 ? `<p>${escapeHtml(teacher.experience + ' سال سابقه')}</p>` : '';
  const email = teacher.email
    ? `<p><a href="mailto:${attr(teacher.email)}">${escapeHtml(teacher.email)}</a></p>`
    : '';
  const bio =
    teacher.bio || teacher.bioEn
      ? `<section><h2>زندگی‌نامه</h2>${bioParagraphs(teacher.bio || teacher.bioEn)}</section>`
      : '';
  const othersLinks = others.length
    ? `<nav aria-label="دیگر استادان"><h2>دیگر استادان</h2><ul>${others
        .map(
          (o) =>
            `<li><a href="/teachers/${attr(teacherSlug(o))}">${escapeHtml(o.name)}${
              o.subject ? ' — معلم ' + escapeHtml(o.subject) : ''
            }</a></li>`,
        )
        .join('')}</ul></nav>`
    : '';

  return `<main><nav aria-label="breadcrumb"><a href="/teachers">کادر آموزشی</a></nav>
<article>
<header>${img}<h1>${escapeHtml(teacher.name)}</h1>${alias}${subject}${exp}${email}</header>
${bio}
</article>
${othersLinks}
</main>`;
}

function teachersListContent(teachers) {
  const items = teachers
    .filter((t) => t && t.name)
    .map(
      (t) =>
        `<li><a href="/teachers/${attr(teacherSlug(t))}">${escapeHtml(t.name)}${
          t.subject ? ' — معلم ' + escapeHtml(t.subject) : ''
        }</a></li>`,
    )
    .join('\n');
  return `<main><h1>${escapeHtml('کادر آموزشی — ' + SCHOOL.nameFa)}</h1>
<p>${escapeHtml(PAGE_META['/teachers'].description)}</p>
<ul>${items}</ul>
</main>`;
}

// Minimal fallback for the other static pages: an <h1>, intro and primary nav.
function staticContent(key) {
  const m = PAGE_META[key];
  const heading = m.title.split(' | ')[0] === m.title ? SCHOOL.nameFa : m.title.split(' | ')[0];
  const nav = Object.keys(PAGE_META)
    .map((k) => `<li><a href="${k}">${escapeHtml(PAGE_META[k].title.split(' | ')[0])}</a></li>`)
    .join('');
  return `<main><h1>${escapeHtml(heading)}</h1>
<p>${escapeHtml(m.description)}</p>
<nav aria-label="ناوبری اصلی"><ul>${nav}</ul></nav>
</main>`;
}

// ── data fetching (best effort) ─────────────────────────────────────
async function fetchJson(url) {
  try {
    const res = await fetch(url, { headers: { accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn(`[prerender] fetch failed: ${url} — ${err.message}`);
    return null;
  }
}

async function loadData() {
  const [t, n] = await Promise.all([
    fetchJson(`${DATA_URL}/api/teachers`),
    fetchJson(`${DATA_URL}/api/news?limit=1000`),
  ]);
  const teachers = (t && (t.data || t)) || [];
  const news = (n && (n.data || n)) || [];
  return {
    teachers: Array.isArray(teachers) ? teachers.filter((x) => x && x.active !== false) : [],
    news: Array.isArray(news) ? news : [],
  };
}

// ── sitemap ─────────────────────────────────────────────────────────
function buildSitemap(entries) {
  const urls = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${escapeHtml(e.loc)}</loc>` +
        (e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : '') +
        `\n    <changefreq>${e.changefreq || 'weekly'}</changefreq>` +
        `\n    <priority>${e.priority ?? '0.7'}</priority>\n  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// ── main ────────────────────────────────────────────────────────────
async function main() {
  const templatePath = join(DIST, 'index.html');
  if (!existsSync(templatePath)) {
    console.error('[prerender] dist/index.html not found — run `vite build` first.');
    process.exit(1);
  }
  const template = await readFile(templatePath, 'utf8');
  const { teachers, news } = await loadData();
  console.log(`[prerender] data: ${teachers.length} teachers, ${news.length} news`);

  const sitemap = [];
  const now = new Date().toISOString().slice(0, 10);

  // Home
  {
    const seo = pageSeo('/');
    const html = renderPage(template, {
      title: seo.title,
      headTags: buildHead({ ...seo, lang: 'fa', jsonLd: [organizationJsonLd(), websiteJsonLd()] }),
      contentHtml: staticContent('/'),
    });
    await writeRoute('/', html);
    sitemap.push({ loc: absUrl('/'), lastmod: now, changefreq: 'weekly', priority: '1.0' });
  }

  // Other static pages (skip '/' and '/teachers' handled separately)
  for (const key of Object.keys(PAGE_META)) {
    if (key === '/' || key === '/teachers') continue;
    const seo = pageSeo(key);
    const html = renderPage(template, {
      title: seo.title,
      headTags: buildHead({ ...seo, lang: 'fa', jsonLd: seo.jsonLd }),
      contentHtml: staticContent(key),
    });
    await writeRoute(key, html);
    sitemap.push({ loc: absUrl(key), lastmod: now, changefreq: 'weekly', priority: '0.7' });
  }

  // Teachers list
  {
    const seo = pageSeo('/teachers');
    const listJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: seo.title,
      url: absUrl('/teachers'),
      inLanguage: 'fa',
      about: { '@type': 'EducationalOrganization', name: SCHOOL.nameFa, url: SITE_URL },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: teachers
          .filter((t) => t && t.name)
          .map((t, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: absUrl(`/teachers/${teacherSlug(t)}`),
            name: t.name,
          })),
      },
    };
    const html = renderPage(template, {
      title: seo.title,
      headTags: buildHead({
        ...seo,
        lang: 'fa',
        keywords: [SCHOOL.nameFa, SCHOOL.nameEn, 'کادر آموزشی', 'استادان', 'معلمان'],
        jsonLd: [listJsonLd, organizationJsonLd()],
      }),
      contentHtml: teachersListContent(teachers),
    });
    await writeRoute('/teachers', html);
    sitemap.push({ loc: absUrl('/teachers'), lastmod: now, changefreq: 'weekly', priority: '0.9' });
  }

  // Individual teacher pages
  const seenSlugs = new Set();
  for (const teacher of teachers) {
    if (!teacher || !teacher.name) continue;
    const seo = teacherSeo(teacher);
    if (!seo.slug || seenSlugs.has(seo.slug)) continue;
    seenSlugs.add(seo.slug);
    const others = teachers.filter((o) => o && o.name && teacherSlug(o) !== seo.slug).slice(0, 8);
    const html = renderPage(template, {
      title: seo.title,
      headTags: buildHead({ ...seo, lang: 'fa', jsonLd: [...seo.jsonLd, organizationJsonLd()] }),
      contentHtml: teacherContent(teacher, seo, others),
      bootstrap: { type: 'teacher', slug: seo.slug, teacher },
    });
    await writeRoute(`/teachers/${seo.slug}`, html);
    sitemap.push({
      loc: seo.canonical,
      lastmod: (teacher.updatedAt || '').slice(0, 10) || now,
      changefreq: 'monthly',
      priority: '0.8',
    });
  }

  // News article pages
  for (const item of news) {
    if (!item || !item._id) continue;
    const canonical = absUrl(`/news/${item._id}`);
    const title = item.title || 'خبر';
    const description = truncate(item.excerpt || cleanText(item.content), 200);
    const articleJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: cleanText(title).slice(0, 110),
      description,
      url: canonical,
      inLanguage: 'fa',
      ...(item.image ? { image: item.image } : {}),
      ...(item.publishDate ? { datePublished: new Date(item.publishDate).toISOString() } : {}),
      ...(item.updatedAt ? { dateModified: new Date(item.updatedAt).toISOString() } : {}),
      publisher: { '@type': 'Organization', name: SCHOOL.nameFa, url: absUrl('/') },
      mainEntityOfPage: canonical,
    };
    const content = `<main><nav aria-label="breadcrumb"><a href="/news">اخبار</a></nav>
<article><h1>${escapeHtml(title)}</h1>${
      item.image ? `<img src="${attr(item.image)}" alt="${attr(title)}" />` : ''
    }${bioParagraphs(item.content || item.excerpt)}</article></main>`;
    const html = renderPage(template, {
      title: `${title} | ${SCHOOL.nameFa}`,
      headTags: buildHead({
        title: `${title} | ${SCHOOL.nameFa}`,
        description,
        canonical,
        image: item.image,
        type: 'article',
        lang: 'fa',
        jsonLd: [articleJsonLd],
      }),
      contentHtml: content,
      bootstrap: { type: 'news', id: String(item._id) },
    });
    await writeRoute(`/news/${item._id}`, html);
    sitemap.push({
      loc: canonical,
      lastmod: (item.updatedAt || item.publishDate || '').slice(0, 10) || now,
      changefreq: 'monthly',
      priority: '0.6',
    });
  }

  // sitemap.xml
  await writeFile(join(DIST, 'sitemap.xml'), buildSitemap(sitemap), 'utf8');
  console.log(`[prerender] wrote sitemap.xml with ${sitemap.length} urls`);

  // robots.txt — kept in sync with the configured SITE_URL.
  const robots =
    `User-agent: *\n` +
    `Allow: /\n` +
    `Disallow: /admin\n` +
    `Disallow: /admin/\n` +
    `Disallow: /api/\n\n` +
    `Sitemap: ${absUrl('/sitemap.xml')}\n`;
  await writeFile(join(DIST, 'robots.txt'), robots, 'utf8');
  console.log('[prerender] wrote robots.txt');
  console.log(`[prerender] done. ${seenSlugs.size} teacher pages, ${news.length} news pages.`);
}

main().catch((err) => {
  console.error('[prerender] fatal:', err);
  process.exit(1);
});
