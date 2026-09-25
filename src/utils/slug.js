// Deterministic, stable teacher slugs shared by the React app and the
// build-time prerender script. A slug is the permanent, crawlable identifier
// used in /teachers/<slug> URLs, so it must be reproducible from teacher data
// alone (no database writes required).
//
// Resolution order for a teacher's slug:
//   1. an explicit `slug` field (curated in the admin panel)
//   2. a slug derived from `nameEn` (English name, if present)
//   3. a curated transliteration override for known Persian names
//   4. an automatic Persian -> Latin transliteration of `name`
//   5. the Mongo `_id` as a last-resort fallback

// Honorifics / titles that should not appear in a URL slug but are kept in the
// displayed name exactly as stored.
const HONORIFICS = ['استاد', 'محترم', 'محترمه', 'داکتر', 'دکتر', 'انجنیر', 'مولوی', 'حاجی', 'معلم'];

// Curated slugs for the current faculty so their URLs read naturally and match
// the spellings the school and the public actually use. This maps the exact
// stored Persian name to a hand-picked Latin slug. It does NOT alter any
// displayed name or biography — it only controls the URL.
const SLUG_OVERRIDES = {
  'استاد شیرحسین برجگیوال': 'shir-hussain-burjgiwal',
  'علی احمد فکور': 'ali-ahmad-fakoor',
  'علی نظری': 'ali-nazari',
  'محمد محسن احمدی': 'mohammad-mohsen-ahmadi',
};

// Optional English aliases (transliterations) surfaced in metadata / structured
// data for discoverability. These never replace the Persian name on the page.
const ALIAS_OVERRIDES = {
  'استاد شیرحسین برجگیوال': 'Shir Hussain Burjgiwal',
  'علی احمد فکور': 'Ali Ahmad Fakoor',
  'علی نظری': 'Ali Nazari',
  'محمد محسن احمدی': 'Mohammad Mohsen Ahmadi',
};

// Character-level Persian/Arabic -> Latin transliteration table. Best-effort:
// good enough to produce a readable, unique, URL-safe slug when no curated
// value exists. It is never shown to users.
const TRANSLIT = {
  ا: 'a', آ: 'a', أ: 'a', إ: 'e', ب: 'b', پ: 'p', ت: 't', ث: 's', ج: 'j', چ: 'ch',
  ح: 'h', خ: 'kh', د: 'd', ذ: 'z', ر: 'r', ز: 'z', ژ: 'zh', س: 's', ش: 'sh', ص: 's',
  ض: 'z', ط: 't', ظ: 'z', ع: 'a', غ: 'gh', ف: 'f', ق: 'q', ک: 'k', ك: 'k', گ: 'g',
  ل: 'l', م: 'm', ن: 'n', و: 'o', ه: 'h', ة: 'h', ی: 'i', ي: 'i', ئ: 'y', ء: '',
  // Combining diacritics (harakat) — quoted because they aren't valid bare keys.
  'ٔ': '', 'َ': 'a', 'ِ': 'e', 'ُ': 'o', 'ّ': '', 'ْ': '', 'ٰ': 'a',
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
};

function transliterate(str) {
  return str.split('').map((ch) => (ch in TRANSLIT ? TRANSLIT[ch] : ch)).join('');
}

// Turn arbitrary text into a clean, lowercase, hyphenated URL segment.
export function slugify(input) {
  if (!input) return '';
  return String(input)
    .trim()
    .replace(/[’'".,()]/g, '')
    .replace(/[\s‌/\\_]+/g, '-') // spaces, ZWNJ, slashes, underscores -> hyphen
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '') // drop anything not URL-friendly
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function stripHonorifics(name) {
  let out = String(name || '').trim();
  for (const h of HONORIFICS) {
    if (out.startsWith(h + ' ')) out = out.slice(h.length).trim();
  }
  return out;
}

// The permanent slug for a teacher record.
export function teacherSlug(teacher) {
  if (!teacher) return '';
  if (teacher.slug) return slugify(teacher.slug);

  const name = teacher.name || '';
  if (SLUG_OVERRIDES[name]) return SLUG_OVERRIDES[name];

  if (teacher.nameEn) {
    const s = slugify(teacher.nameEn);
    if (s) return s;
  }

  const translit = slugify(transliterate(stripHonorifics(name)));
  if (translit) return translit;

  return String(teacher._id || '').toLowerCase();
}

// An English alias (transliteration) for metadata / structured data, if known.
export function teacherAlias(teacher) {
  if (!teacher) return '';
  if (teacher.nameEn) return teacher.nameEn;
  return ALIAS_OVERRIDES[teacher.name || ''] || '';
}

// Find a teacher in a list by slug, tolerant of id-based and legacy links.
export function findTeacherBySlug(list, slug) {
  if (!Array.isArray(list) || !slug) return null;
  const target = String(slug).toLowerCase();
  return (
    list.find((t) => teacherSlug(t) === target) ||
    list.find((t) => String(t._id).toLowerCase() === target) ||
    null
  );
}
