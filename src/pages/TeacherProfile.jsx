import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, GraduationCap, Award, UserRound, ArrowRight, ArrowLeft } from 'lucide-react';
import { useApi } from '../hooks/useApi.js';
import Seo from '../components/Seo.jsx';
import { teacherSeo, organizationJsonLd } from '../utils/seo.js';
import { teacherSlug, teacherAlias, findTeacherBySlug } from '../utils/slug.js';
import { SCHOOL } from '../config/site.js';

// Teacher data prerendered into the initial HTML (window.__SEO_BOOTSTRAP__) is
// used for an instant first paint; the API list is still fetched so users see
// the freshest data and we can render "other faculty" links.
function readBootstrap(slug) {
  if (typeof window === 'undefined') return null;
  const b = window.__SEO_BOOTSTRAP__;
  if (b && b.type === 'teacher' && b.slug === slug && b.teacher) return b.teacher;
  return null;
}

export default function TeacherProfile() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === 'fa';
  const { data: teachers, loading } = useApi('/api/teachers');

  const bootstrap = useMemo(() => readBootstrap(slug), [slug]);
  const list = teachers && teachers.length ? teachers : bootstrap ? [bootstrap] : [];
  const teacher = findTeacherBySlug(list, slug) || bootstrap;

  // Still loading and nothing to show yet.
  if (!teacher && loading) {
    return (
      <div className="section">
        <div className="container flex justify-center py-24">
          <div className="w-10 h-10 border-[3px] border-primary-200 dark:border-primary-500/30 border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  // Loaded but no such teacher.
  if (!teacher) {
    return (
      <div className="section">
        <Seo
          title={`${isFa ? 'معلم یافت نشد' : 'Teacher not found'} | ${SCHOOL.nameFa}`}
          description=""
          noindex
          lang={i18n.language}
        />
        <div className="container text-center py-24">
          <h1 className="text-2xl font-bold text-body-strong mb-4">
            {isFa ? 'این استاد یافت نشد' : 'Teacher not found'}
          </h1>
          <Link to="/teachers" className="text-primary-600 dark:text-primary-300 font-medium">
            {isFa ? 'بازگشت به کادر آموزشی' : 'Back to faculty'}
          </Link>
        </div>
      </div>
    );
  }

  const seo = teacherSeo(teacher);
  const alias = teacherAlias(teacher);
  const others = (teachers || [])
    .filter((x) => teacherSlug(x) !== seo.slug)
    .slice(0, 6);

  const BackIcon = isFa ? ArrowRight : ArrowLeft;

  return (
    <div>
      <Seo
        title={seo.title}
        description={seo.description}
        canonical={seo.canonical}
        image={seo.image}
        type="profile"
        keywords={seo.keywords}
        jsonLd={[...seo.jsonLd, organizationJsonLd()]}
        lang={i18n.language}
      />

      <div className="section">
        <div className="container max-w-4xl">
          {/* Breadcrumb / back link — semantic internal navigation */}
          <nav className="mb-6 text-sm" aria-label="breadcrumb">
            <Link
              to="/teachers"
              className="inline-flex items-center gap-1.5 text-body-muted hover:text-primary-600 dark:hover:text-primary-300 transition-colors"
            >
              <BackIcon className="w-4 h-4" />
              {isFa ? 'کادر آموزشی' : 'Faculty'}
            </Link>
          </nav>

          <article className="card p-6 md:p-10">
            <header className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8 text-center sm:text-start">
              <div className="shrink-0 w-32 h-32 rounded-2xl overflow-hidden bg-primary-600 flex items-center justify-center shadow-lg">
                {teacher.image ? (
                  <img
                    src={teacher.image}
                    alt={`${teacher.name}${teacher.subject ? ' — معلم ' + teacher.subject : ''} — ${SCHOOL.nameFa}`}
                    className="w-full h-full object-cover"
                    width="128"
                    height="128"
                  />
                ) : (
                  <UserRound className="w-16 h-16 text-white/90" />
                )}
              </div>

              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-black text-body-strong mb-2 tracking-tight">
                  {teacher.name}
                </h1>
                {alias && (
                  <p className="text-sm text-body-muted mb-2" dir="ltr">
                    {alias}
                  </p>
                )}
                {teacher.subject && (
                  <p className="inline-flex items-center gap-1.5 text-primary-600 dark:text-primary-300 font-semibold">
                    <GraduationCap className="w-4 h-4" />
                    {isFa ? `معلم ${teacher.subject}` : teacher.subject}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-4 text-sm text-body-muted">
                  {teacher.experience > 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="w-4 h-4" />
                      {isFa
                        ? `${teacher.experience} سال سابقه`
                        : `${teacher.experience} years of experience`}
                    </span>
                  )}
                  {teacher.email && (
                    <a
                      href={`mailto:${teacher.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-primary-600 dark:hover:text-primary-300"
                    >
                      <Mail className="w-4 h-4" />
                      {teacher.email}
                    </a>
                  )}
                </div>
              </div>
            </header>

            {(teacher.bio || teacher.bioEn) && (
              <section aria-label={isFa ? 'زندگی‌نامه' : 'Biography'}>
                <h2 className="text-lg font-bold text-body-strong mb-3">
                  {isFa ? 'زندگی‌نامه' : 'Biography'}
                </h2>
                <div className="prose-fa text-body leading-loose whitespace-pre-line">
                  {isFa ? teacher.bio || teacher.bioEn : teacher.bioEn || teacher.bio}
                </div>
              </section>
            )}
          </article>

          {/* Internal links to other faculty — helps crawlers discover pages */}
          {others.length > 0 && (
            <section className="mt-12">
              <h2 className="text-lg font-bold text-body-strong mb-4">
                {isFa ? 'دیگر استادان' : 'Other faculty'}
              </h2>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {others.map((o) => (
                  <li key={o._id}>
                    <Link
                      to={`/teachers/${teacherSlug(o)}`}
                      className="block card px-4 py-3 hover:-translate-y-0.5 transition-transform"
                    >
                      <span className="font-semibold text-body-strong">{o.name}</span>
                      {o.subject && (
                        <span className="block text-sm text-body-muted">
                          {isFa ? `معلم ${o.subject}` : o.subject}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
