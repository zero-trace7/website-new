import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, Award, GraduationCap, ChevronDown, Quote, UserRound, ArrowLeft, ArrowRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../components/Reveal.jsx';
import Seo from '../components/Seo.jsx';
import { useApi } from '../hooks/useApi.js';
import { teacherSlug } from '../utils/slug.js';
import { pageSeo, organizationJsonLd } from '../utils/seo.js';
import { SITE_URL, SCHOOL, absUrl } from '../config/site.js';

// Sensible bilingual defaults so the section renders even before the admin
// has entered data (or when the backend is offline). The admin dashboard
// (Manage Principal) overrides every field via the Content API.
const principalDefaults = {
  name:    { fa: 'مدیر لیسه عبدالرحیم شهید', en: 'Principal, Abdul Rahim Shahid High School' },
  title:   { fa: 'پیام مدیر', en: 'Message from the Principal' },
  bio: {
    fa: 'به لیسه عبدالرحیم شهید خوش آمدید. ما با افتخار به بیش از هجده هزار دانش‌آموز در سه نوبت درسی خدمت می‌کنیم و متعهد به فراهم‌آوری آموزش باکیفیت، محیط امن و پرورش نسلی آگاه و مسئولیت‌پذیر هستیم. همکاری خانواده‌ها و تلاش کادر آموزشی، سرمایهٔ اصلی پیشرفت ماست.',
    en: 'Welcome to Abdul Rahim Shahid High School. We are proud to serve more than eighteen thousand students across three daily shifts, committed to delivering quality education, a safe environment, and nurturing a knowledgeable, responsible generation. The partnership of families and the dedication of our teaching staff are the foundation of our progress.',
  },
};

function PrincipalProfile({ content, isFa }) {
  const c = content || {};
  const pick = (key, def) => {
    const node = c[`principal_${key}`];
    const val = isFa ? node?.value : (node?.valueEn || node?.value);
    return (val && val.trim()) ? val : def[isFa ? 'fa' : 'en'];
  };

  const name = pick('name', principalDefaults.name);
  const title = pick('title', principalDefaults.title);
  const bio = pick('bio', principalDefaults.bio);
  const image = c.principal_image?.value || '';

  return (
    <section className="section pb-0">
      <div className="container">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 text-white shadow-elevation-3">
          {/* decorative accents */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <div className="absolute -top-16 -end-16 w-72 h-72 rounded-full bg-white/[.05]" />
            <div className="absolute -bottom-24 -start-10 w-72 h-72 rounded-full bg-primary-400/10" />
          </div>

          <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-10 p-8 md:p-12">
            {/* Photo */}
            <div className="shrink-0">
              <div className="w-40 h-40 md:w-52 md:h-52 rounded-3xl ring-4 ring-white/15 shadow-elevation-3 overflow-hidden bg-white/10 flex items-center justify-center">
                {image ? (
                  <img src={image} alt={name} className="w-full h-full object-cover" />
                ) : (
                  <UserRound className="w-20 h-20 text-white/50" />
                )}
              </div>
            </div>

            {/* Details */}
            <div className="flex-1 text-center md:text-start">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-blue-200/90 mb-3">
                <GraduationCap className="w-4 h-4" />
                {title}
              </span>
              <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4">{name}</h2>
              <div className="relative">
                <Quote className="hidden md:block absolute -start-8 -top-2 w-6 h-6 text-white/20 rtl-flip" aria-hidden="true" />
                <p className="text-blue-100/85 leading-relaxed max-w-2xl mx-auto md:mx-0 whitespace-pre-line">
                  {bio}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const avatarColors = [
  'bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 'bg-amber-500',
  'bg-rose-500', 'bg-indigo-500', 'bg-teal-500', 'bg-orange-500',
];

function TeacherCard({ teacher, isFa, colorIdx }) {
  const { t } = useTranslation();
  const name = isFa ? teacher.name : teacher.nameEn || teacher.name;
  const subject = isFa ? teacher.subject : teacher.subjectEn || teacher.subject;
  const bio = isFa ? teacher.bio : teacher.bioEn || teacher.bio;
  const initial = (name || '?').charAt(0);

  const [expanded, setExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);
  const bioRef = useRef(null);

  // Detect whether the bio actually overflows the clamped height, so the
  // Read more / less control only appears when there is hidden text.
  useLayoutEffect(() => {
    const el = bioRef.current;
    if (!el) return;
    const check = () => {
      if (!bioRef.current) return;
      // Measure against the collapsed (clamped) state.
      const node = bioRef.current;
      setIsClamped(node.scrollHeight - node.clientHeight > 1);
    };
    if (!expanded) check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [bio, expanded]);

  return (
    <div className="card p-6 text-center h-full flex flex-col transition-all duration-300 hover:-translate-y-1">
      {/* Avatar */}
      <div className="relative mx-auto mb-4 w-24 h-24">
        <div className={`w-24 h-24 ${avatarColors[colorIdx % avatarColors.length]} rounded-full flex items-center justify-center overflow-hidden shadow-lg`}>
          {teacher.image ? (
            <img src={teacher.image} alt={name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-3xl font-bold text-white">{initial}</span>
          )}
        </div>
        {teacher.image && (
          <div className="absolute -bottom-1 -end-1 w-7 h-7 bg-surface-raised border border-border-subtle rounded-full flex items-center justify-center shadow-md">
            <GraduationCap className="w-3.5 h-3.5 text-primary-600 dark:text-primary-300" />
          </div>
        )}
      </div>

      <h3 className="text-lg font-bold text-body-strong mb-1">
        <Link
          to={`/teachers/${teacherSlug(teacher)}`}
          className="hover:text-primary-600 dark:hover:text-primary-300 transition-colors focus:outline-none focus-visible:underline"
        >
          {name}
        </Link>
      </h3>
      <p className="text-sm text-primary-600 dark:text-primary-300 font-medium mb-3">{subject}</p>

      {bio && (
        <div className="mb-4">
          <p
            ref={bioRef}
            className={`text-sm text-body-muted leading-relaxed transition-all duration-300 ${expanded ? '' : 'line-clamp-3'}`}
          >
            {bio}
          </p>
          {(isClamped || expanded) && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-primary-600 dark:text-primary-300 hover:gap-1.5 transition-all"
            >
              {expanded ? t('teachers.readLess') : t('teachers.readMore')}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>
      )}

      {/* Footer pinned to the bottom so cards align despite different bio lengths */}
      <div className="mt-auto">
        <div className="inline-flex items-center gap-2 bg-surface-sunken rounded-lg px-3 py-1.5">
          <Award className="w-4 h-4 text-primary-500 dark:text-primary-400" />
          <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">
            {teacher.experience} {isFa ? 'سال تجربه' : 'yrs exp'}
          </span>
        </div>

        {teacher.email && (
          <a
            href={`mailto:${teacher.email}`}
            className="mt-4 flex items-center justify-center gap-1.5 text-body-muted hover:text-primary-600 dark:hover:text-primary-300 text-sm transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span className="truncate max-w-[180px]">{teacher.email}</span>
          </a>
        )}

        <Link
          to={`/teachers/${teacherSlug(teacher)}`}
          className="mt-4 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-300 hover:gap-2.5 transition-all"
        >
          {isFa ? 'مشاهده پروفایل' : 'View full profile'}
          {isFa ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </Link>
      </div>
    </div>
  );
}

export default function Teachers() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === 'fa';
  const { data: teachers, loading } = useApi('/api/teachers');
  const { data: content } = useApi('/api/content/teachers');

  const defaults = [
    { _id: '1', name: 'احمد محمدی', nameEn: 'Ahmad Mohammadi', subject: 'ریاضی', subjectEn: 'Mathematics', experience: 12, bio: 'متخصص ریاضی با ۱۲ سال سابقه تدریس', bioEn: 'Mathematics specialist with 12 years of teaching experience' },
    { _id: '2', name: 'فاطمه رحیمی', nameEn: 'Fatima Rahimi', subject: 'علوم', subjectEn: 'Science', experience: 8, bio: 'معلم علوم پرانرژی و خلاق', bioEn: 'Energetic and creative science teacher' },
    { _id: '3', name: 'محمد کریمی', nameEn: 'Mohammad Karimi', subject: 'ادبیات', subjectEn: 'Literature', experience: 15, bio: 'مدرس ادبیات فارسی با سابقه درخشان', bioEn: 'Dari literature instructor with a distinguished record' },
    { _id: '4', name: 'زهرا نوری', nameEn: 'Zahra Nouri', subject: 'زبان انگلیسی', subjectEn: 'English', experience: 10, bio: 'متخصص آموزش زبان انگلیسی', bioEn: 'English language teaching specialist' },
    { _id: '5', name: 'علی حسینی', nameEn: 'Ali Hosseini', subject: 'تاریخ', subjectEn: 'History', experience: 7, bio: 'محقق و مدرس تاریخ', bioEn: 'History researcher and instructor' },
    { _id: '6', name: 'مریم صادقی', nameEn: 'Maryam Sadeqi', subject: 'هنر', subjectEn: 'Art', experience: 9, bio: 'هنرمند و مدرس خلاق', bioEn: 'Artist and creative instructor' },
  ];

  const list = (teachers && teachers.length > 0) ? teachers : defaults;

  const seo = pageSeo('/teachers');
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: seo.title,
    url: absUrl('/teachers'),
    inLanguage: 'fa',
    about: { '@type': 'EducationalOrganization', name: SCHOOL.nameFa, url: SITE_URL },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: list
        .filter((tch) => tch && tch.name)
        .map((tch, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: absUrl(`/teachers/${teacherSlug(tch)}`),
          name: tch.name,
        })),
    },
  };

  return (
    <div>
      <Seo
        title={seo.title}
        description={seo.description}
        canonical={seo.canonical}
        image={seo.image}
        keywords={[SCHOOL.nameFa, SCHOOL.nameEn, 'کادر آموزشی', 'استادان', 'معلمان']}
        jsonLd={[itemListJsonLd, organizationJsonLd()]}
        lang={i18n.language}
      />
      <div className="page-hero">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-10 start-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-white/[.03]" />
        </div>
        <div className="relative">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-blue-300 mb-4">
            {isFa ? 'کادر آموزشی' : 'Faculty'}
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">{t('teachers.title')}</h1>
          <p className="text-lg text-blue-200/80 max-w-lg mx-auto leading-relaxed">{t('teachers.subtitle')}</p>
        </div>
      </div>

      {/* Principal profile — displayed prominently above the teacher grid */}
      <PrincipalProfile content={content} isFa={isFa} />

      <section className="section">
        <div className="container">
          <SectionTitle title={isFa ? 'کادر آموزشی' : 'Our Faculty'} />
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-[3px] border-primary-200 dark:border-primary-500/30 border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin" />
            </div>
          ) : list.length === 0 ? (
            <p className="text-center text-body-muted py-20">{t('admin.noItems')}</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {list.map((teacher, idx) => (
                <Reveal key={teacher._id} delay={Math.min(idx * 0.05, 0.3)} className="h-full">
                  <TeacherCard teacher={teacher} isFa={isFa} colorIdx={idx} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
