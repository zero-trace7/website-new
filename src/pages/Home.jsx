import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowLeft, BookOpen, Users, Award, Star, Calendar, GraduationCap, Clock, Shield, ChevronRight, ChevronLeft } from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import { useApi } from '../hooks/useApi.js';
import HeroSlider from '../components/HeroSlider.jsx';

function StatBlock({ icon: Icon, value, label, color }) {
  return (
    <div className="text-center py-8 px-4">
      <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <div className="text-3xl md:text-4xl font-black text-white mb-1 tracking-tight">{value}</div>
      <div className="text-blue-200/80 text-sm font-medium">{label}</div>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc, index }) {
  const gradients = [
    { from: 'from-blue-500', to: 'to-blue-600', shadow: 'shadow-blue-500/20' },
    { from: 'from-emerald-500', to: 'to-emerald-600', shadow: 'shadow-emerald-500/20' },
    { from: 'from-amber-500', to: 'to-amber-600', shadow: 'shadow-amber-500/20' },
    { from: 'from-violet-500', to: 'to-violet-600', shadow: 'shadow-violet-500/20' },
  ];
  const g = gradients[index % 4];
  return (
    <div className="card p-6 md:p-8 transition-all duration-300 hover:-translate-y-1">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${g.from} ${g.to} flex items-center justify-center mb-5 ${g.shadow}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-base font-bold text-primary-900 dark:text-body-strong mb-2">{title}</h3>
      <p className="text-sm text-body-muted leading-relaxed">{desc}</p>
    </div>
  );
}

export default function Home() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === 'fa';
  const Arrow = isFa ? ArrowLeft : ArrowRight;

  const { data: programs } = useApi('/api/programs?limit=3');
  const { data: news } = useApi('/api/news?limit=3');
  const { data: events } = useApi('/api/events?limit=3');

  const features = [
    {
      icon: BookOpen,
      title: isFa ? 'آموزش باکیفیت' : 'Quality Education',
      desc: isFa ? 'برنامه‌های درسی به‌روز و مطابق با استانداردهای بین‌المللی' : 'Up-to-date curricula aligned with international standards',
    },
    {
      icon: Users,
      title: isFa ? 'معلمان مجرب' : 'Experienced Teachers',
      desc: isFa ? 'تیمی از متخصصان با سال‌ها سابقه تدریس' : 'A team of specialists with years of teaching experience',
    },
    {
      icon: Award,
      title: isFa ? 'فعالیت‌های فوق برنامه' : 'Extracurricular',
      desc: isFa ? 'ورزش، هنر، موسیقی و سایر فعالیت‌های پرورشی' : 'Sports, arts, music and other enrichment activities',
    },
    {
      icon: Shield,
      title: isFa ? 'محیط امن' : 'Safe Environment',
      desc: isFa ? 'امنیت و رفاه دانش‌آموزان اولویت اول ماست' : 'Student safety and wellbeing is our top priority',
    },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* ── Hero ── */}
      <section className="hero-gradient relative min-h-[90vh] flex items-center pt-16">
        <HeroSlider />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-[3]">
          {/* Text */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2.5 bg-white/[.08] backdrop-blur-md border border-white/[.1] rounded-full px-5 py-2 text-sm text-gold-300 font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-400" />
              </span>
              {isFa ? 'بهترین لیسه غرب کابل' : 'Best High School in West Kabul'}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.08] mb-6 tracking-tight">
              {t('home.heroTitle')}
            </h1>
            <p className="text-lg md:text-xl text-blue-200/80 leading-relaxed mb-10 max-w-lg">
              {t('home.heroSubtitle')}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/about" className="btn-gold btn-lg gap-2">
                {t('home.heroBtn')}
                <Arrow className="w-5 h-5" />
              </Link>
              <Link to="/admissions" className="btn btn-lg gap-2 backdrop-blur-md bg-white/[.08] border-2 border-white/25 text-white hover:bg-white hover:text-primary-900 transition-all duration-300">
                {t('home.heroBtn2')}
              </Link>
            </div>

            {/* Quick stats */}
            <div className="hidden sm:flex gap-8 mt-12 pt-8 border-t border-white/[.08]">
              {[
                { n: '18000+', l: isFa ? 'دانش‌آموز' : 'Students' },
                { n: '300+', l: isFa ? 'آموزگار' : 'Teachers' },
                { n: '25+', l: isFa ? 'سال تجربه' : 'Years' },
              ].map((s, i) => (
                <div key={i}>
                  <p className="text-2xl font-black text-white tracking-tight">{s.n}</p>
                  <p className="text-xs text-blue-300/70 mt-1 font-medium">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Glass card with floating elements */}
          <div className="hidden lg:flex justify-center animate-slide-up">
            <div className="relative">
              {/* Main glass card */}
              <div className="w-72 h-72 lg:w-80 lg:h-80 glass-card rounded-3xl flex items-center justify-center animate-float">
                <div className="text-center text-white">
                  <div className="w-20 h-20 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-2xl shadow-gold-500/30">
                    <GraduationCap className="w-10 h-10 text-white" />
                  </div>
                  <p className="font-bold text-xl lg:text-2xl">{isFa ? 'آینده‌سازان' : 'Future Makers'}</p>
                  <p className="text-blue-200/70 text-sm mt-1">{isFa ? 'از سال ۱۳۸۰' : 'Since 2001'}</p>
                </div>
              </div>

              {/* Floating stat 1 */}
              <div className="absolute -top-4 -end-4 bg-white/95 dark:bg-surface-raised/95 backdrop-blur-sm rounded-2xl shadow-elevation-3 p-4 flex items-center gap-3 border border-gray-100 dark:border-border-subtle">
                <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-500/15 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-2xs text-gray-400 dark:text-body-muted font-semibold uppercase tracking-wider">{isFa ? 'دانش‌آموزان' : 'Students'}</p>
                  <p className="font-bold text-primary-900 dark:text-body-strong text-lg tracking-tight">+18000</p>
                </div>
              </div>

              {/* Floating stat 2 */}
              <div className="absolute -bottom-4 -start-4 bg-white/95 dark:bg-surface-raised/95 backdrop-blur-sm rounded-2xl shadow-elevation-3 p-4 flex items-center gap-3 border border-gray-100 dark:border-border-subtle">
                <div className="w-10 h-10 bg-amber-100 dark:bg-amber-500/15 rounded-xl flex items-center justify-center">
                  <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-2xs text-gray-400 dark:text-body-muted font-semibold uppercase tracking-wider">{isFa ? 'جوایز' : 'Awards'}</p>
                  <p className="font-bold text-primary-900 dark:text-body-strong text-lg tracking-tight">+50</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave transition */}
        <div className="absolute bottom-0 inset-x-0 z-[4]">
          <svg viewBox="0 0 1440 100" className="w-full fill-surface-base" preserveAspectRatio="none">
            <path d="M0,30 C320,100 640,0 960,70 C1280,140 1440,40 1440,40 L1440,100 L0,100 Z" />
          </svg>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-primary-800 -mt-px relative z-[2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[.06]">
            <StatBlock icon={Users} value="18000+" label={t('home.statsStudents')} color="bg-blue-500/80" />
            <StatBlock icon={Award} value="300+" label={t('home.statsTeachers')} color="bg-amber-500/80" />
            <StatBlock icon={Clock} value="25+" label={t('home.statsYears')} color="bg-emerald-500/80" />
            <StatBlock icon={GraduationCap} value="3500+" label={t('home.statsGraduates')} color="bg-violet-500/80" />
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section className="section bg-surface-base dark:bg-surface-sunken/40">
        <div className="container">
          <SectionTitle title={t('home.whyUs')} subtitle={t('home.whyUsDesc')} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {features.map((f, i) => <FeatureCard key={i} {...f} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── Programs ── */}
      {programs && programs.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionTitle title={t('home.featuredPrograms')} />
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {programs.map((p) => (
                <div key={p._id} className="card group transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  {p.image && (
                    <div className="h-48 overflow-hidden">
                      <img src={p.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-8 h-8 bg-primary-50 dark:bg-primary-500/15 rounded-lg flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                      </div>
                      <span className="text-2xs font-semibold text-primary-600 dark:text-primary-300 bg-primary-50 dark:bg-primary-500/15 px-2.5 py-1 rounded-full">
                        {isFa ? p.duration : p.durationEn || p.duration}
                      </span>
                    </div>
                    <h3 className="font-bold text-primary-900 dark:text-body-strong mb-2 leading-snug">{isFa ? p.title : p.titleEn || p.title}</h3>
                    <p className="text-body-muted text-sm line-clamp-2 mb-5 leading-relaxed">{isFa ? p.description : p.descriptionEn || p.description}</p>
                    <Link to="/programs" className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 font-semibold text-sm hover:gap-2 transition-all">
                      {t('home.readMore')}
                      {isFa ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link to="/programs" className="btn-outline">
                {t('home.viewAll')} <Arrow className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── News ── */}
      {news && news.length > 0 && (
        <section className="section bg-surface-base dark:bg-surface-sunken/40">
          <div className="container">
            <SectionTitle title={t('home.featuredNews')} />
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {news.map((item) => (
                <div key={item._id} className="card group transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  {item.image ? (
                    <div className="h-48 overflow-hidden relative">
                      <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                      <span className="absolute top-3 start-3 text-2xs font-semibold text-white bg-primary-500/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        {isFa ? item.category : item.categoryEn || item.category}
                      </span>
                    </div>
                  ) : (
                    <div className="h-48 bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-500/10 dark:to-primary-500/5 flex items-center justify-center">
                      <span className="text-2xs font-semibold text-primary-600 dark:text-primary-300 bg-primary-50 dark:bg-primary-500/15 px-2.5 py-1 rounded-full">
                        {isFa ? item.category : item.categoryEn || item.category}
                      </span>
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-bold text-primary-900 dark:text-body-strong leading-snug mb-3 line-clamp-2">{isFa ? item.title : item.titleEn || item.title}</h3>
                    <p className="text-body-muted text-sm line-clamp-2 mb-4 leading-relaxed">{isFa ? item.excerpt : item.excerptEn || item.excerpt}</p>
                    <Link to={`/news/${item._id}`} className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 font-semibold text-sm hover:gap-2 transition-all">
                      {t('home.readMore')}
                      {isFa ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link to="/news" className="btn-outline">
                {t('home.viewAll')} <Arrow className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── Events ── */}
      {events && events.length > 0 && (
        <section className="section bg-hero-gradient-alt text-white relative overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 -end-20 w-80 h-80 rounded-full bg-primary-500/[.08] blur-3xl" />
            <div className="absolute bottom-0 start-10 w-60 h-60 rounded-full bg-gold-500/[.06] blur-3xl" />
          </div>
          <div className="container relative">
            <SectionTitle title={t('home.upcomingEvents')} light />
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {events.map((ev) => (
                <div key={ev._id} className="glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-11 h-11 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-gold-500/20">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-2xs text-blue-300/80 uppercase tracking-wider font-medium">
                        {new Date(ev.date).toLocaleDateString(isFa ? 'fa-IR' : 'en-US', { month: 'long', day: 'numeric' })}
                      </p>
                      <p className="text-white font-semibold truncate">{isFa ? ev.title : ev.titleEn || ev.title}</p>
                    </div>
                  </div>
                  <p className="text-blue-200/70 text-sm line-clamp-2 leading-relaxed mb-3">{isFa ? ev.description : ev.descriptionEn || ev.description}</p>
                  {ev.location && (
                    <p className="text-blue-300/50 text-xs">
                      {isFa ? ev.location : ev.locationEn || ev.location}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link to="/events" className="btn backdrop-blur-md bg-white/[.06] border-2 border-white/20 text-white hover:bg-white hover:text-primary-900 transition-all duration-300 px-6 py-3 rounded-xl">
                {t('home.viewAll')} <Arrow className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="section bg-gradient-to-br from-gold-400 via-gold-500 to-amber-600 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 end-0 w-64 h-64 bg-white/[.06] rounded-full blur-3xl -translate-y-1/2" />
          <div className="absolute bottom-0 start-0 w-48 h-48 bg-white/[.06] rounded-full blur-3xl translate-y-1/2" />
        </div>
        <div className="container text-center relative">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tight">
            {isFa ? 'آماده ثبت نام هستید؟' : 'Ready to Enroll?'}
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-md mx-auto leading-relaxed">
            {isFa ? 'همین امروز برای آینده‌ای روشن فرزندتان اقدام کنید.' : 'Take action today for your child\'s bright future.'}
          </p>
          <Link to="/admissions" className="inline-flex items-center gap-2 bg-white dark:bg-surface-raised text-gold-600 dark:text-gold-500 font-bold px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300 active:scale-[0.97] shadow-lg">
            {t('nav.admissions')} <Arrow className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
