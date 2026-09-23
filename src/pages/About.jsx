import { useTranslation } from 'react-i18next';
import { Eye, Target, Heart, Compass, GraduationCap, MapPin } from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import { useApi } from '../hooks/useApi.js';

function ValueCard({ icon: Icon, label, description, color }) {
  return (
    <div className="card p-6 text-center transition-all duration-300 hover:-translate-y-1">
      <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4`}>
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="font-bold text-body-strong mb-1.5">{label}</h3>
      {description && <p className="text-sm text-body-muted leading-relaxed">{description}</p>}
    </div>
  );
}

export default function About() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === 'fa';
  const { data: content } = useApi('/api/content/about');

  const get = (key) => {
    if (!content || !content[key]) return null;
    return isFa ? content[key]?.value : content[key]?.valueEn || content[key]?.value;
  };

  const missionText = get('mission') || (isFa
    ? 'مأموریت ما آموزش با کیفیت به بیش از +۱۸۰۰۰ دانش‌آموز دشت برچی است تا نسل آینده‌ای متعهد، دانشمند و سودمند برای جامعه تربیت کنیم.'
    : 'Our mission is to provide quality education to over 18,000 students in Dasht-e Barchi, shaping a committed, knowledgeable generation that benefits society.');

  const visionText = get('vision') || (isFa
    ? 'چشم‌انداز ما تبدیل شدن به بهترین مرکز آموزشی غرب کابل با امکانات مدرن و فضای آموزشی کافی برای همه دانش‌آموزان است.'
    : 'Our vision is to become the premier educational center in West Kabul with modern facilities and adequate space for all 18,000+ students.');

  const historyText = get('history') || (isFa
    ? 'یکی از بزرگترین لیسه های کابل — دشت برچی، غرب کابل. این لیسه با بیش از +۱۸۰۰۰ دانش‌آموز، +۳۰۰ آموزگار و ۱۱ تیم فوتبال، یک مرکز آموزشی و اجتماعی مهم محسوب می‌شود. تدریس در سه نوبت صبح‌گاهی، عصر و شبانه از پایه اول تا دوازدهم انجام می‌گیرد.'
    : `Abdul Rahim Shahid High School is one of Kabul's largest schools, located in Dasht-e Barchi, West Kabul. With over 18,000 students, 350 teachers, and 11 football teams, it is a major educational and community hub. Classes run from Grade 1 to Grade 12 across three daily shifts: morning, afternoon, and evening.`);

  const values = [
    { icon: Target, label: isFa ? 'تعالی' : 'Excellence', description: isFa ? 'تلاش برای بهترین نتایج در همه زمینه‌ها' : 'Striving for the best results in every field', color: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300' },
    { icon: Heart, label: isFa ? 'احترام' : 'Respect', description: isFa ? 'احترام متقابل بین دانش‌آموزان، معلمان و والدین' : 'Mutual respect among students, teachers, and parents', color: 'bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300' },
    { icon: Eye, label: isFa ? 'صداقت' : 'Integrity', description: isFa ? 'پایبندی به اصول اخلاقی و رفتار صادقانه' : 'Commitment to ethical principles and honest conduct', color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300' },
    { icon: Compass, label: isFa ? 'مسئولیت‌پذیری' : 'Responsibility', description: isFa ? 'تربیت نسلی آگاه و مسئولیت‌پذیر' : 'Nurturing a conscious, responsible generation', color: 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300' },
  ];

  return (
    <div>
      {/* Hero */}
      <div className="page-hero">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 start-10 w-72 h-72 rounded-full bg-white/[.03]" />
          <div className="absolute bottom-10 end-10 w-56 h-56 rounded-full bg-gold-500/[.08]" />
        </div>
        <div className="relative">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-blue-300 mb-4">
            {isFa ? 'درباره ما' : 'Who We Are'}
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">{t('about.title')}</h1>
          <p className="text-lg text-blue-200/80 max-w-lg mx-auto leading-relaxed">{t('about.subtitle')}</p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="section">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {/* Mission */}
            <div className="card p-8 md:p-10 border-t-[3px] !border-t-primary-600 dark:!border-t-primary-400">
              <div className="w-12 h-12 bg-primary-50 dark:bg-primary-500/15 rounded-xl flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-primary-600 dark:text-primary-300" />
              </div>
              <h2 className="text-xl font-bold text-body-strong mb-3">{t('about.mission')}</h2>
              <p className="text-body leading-relaxed text-sm">{missionText}</p>
            </div>

            {/* Vision */}
            <div className="card p-8 md:p-10 border-t-[3px] !border-t-gold-500">
              <div className="w-12 h-12 bg-gold-50 dark:bg-gold-500/15 rounded-xl flex items-center justify-center mb-5">
                <Eye className="w-6 h-6 text-gold-600 dark:text-gold-400" />
              </div>
              <h2 className="text-xl font-bold text-body-strong mb-3">{t('about.vision')}</h2>
              <p className="text-body leading-relaxed text-sm">{visionText}</p>
            </div>
          </div>

          {/* History */}
          <div className="relative rounded-3xl overflow-hidden mb-20 border border-border-subtle">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-blue-50 to-indigo-50 dark:from-primary-500/10 dark:via-primary-600/10 dark:to-indigo-500/10" />
            <div className="relative p-8 md:p-12 lg:p-14">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary-100 dark:bg-primary-500/20 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary-700 dark:text-primary-300" />
                </div>
                <h2 className="text-xl font-bold text-body-strong">{t('about.history')}</h2>
              </div>
              <p className="text-body leading-relaxed max-w-3xl">{historyText}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  { n: '18000+', l: isFa ? 'دانش‌آموز' : 'Students' },
                  { n: '300+', l: isFa ? 'آموزگار' : 'Teachers' },
                  { n: '11', l: isFa ? 'تیم فوتبال' : 'Football Teams' },
                  { n: '25+', l: isFa ? 'سال تجربه' : 'Years' },
                ].map((s) => (
                  <div key={s.l} className="bg-surface-raised rounded-xl px-5 py-3 shadow-sm border border-border-subtle">
                    <p className="text-2xl font-black text-primary-700 dark:text-primary-300 tracking-tight">{s.n}</p>
                    <p className="text-xs text-body-muted font-medium">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Values */}
          <SectionTitle title={t('about.values')} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <ValueCard key={v.label} {...v} />
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section bg-surface-sunken/60">
        <div className="container text-center">
          <div className="w-14 h-14 bg-surface-raised border border-border-subtle rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
            <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-300" />
          </div>
          <h2 className="text-xl font-bold text-body-strong mb-2">
            {isFa ? 'موقعیت مکانی' : 'Location'}
          </h2>
          <p className="text-body-muted max-w-md mx-auto leading-relaxed">
            {isFa
              ? 'دشت برچی، ناحیه ۱۳، غرب کابل — در قلب جامعه با بیش از ۲ میلیون نفر جمعیت.'
              : 'Dasht-e Barchi, District 13, West Kabul — at the heart of a community of over 2 million people.'}
          </p>
        </div>
      </section>
    </div>
  );
}
