import { useTranslation } from 'react-i18next';
import { BookOpen, Users, Clock, CheckCircle, GraduationCap } from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import { useApi } from '../hooks/useApi.js';

const colorBar = (i) => i % 3 === 0 ? 'bg-primary-600' : i % 3 === 1 ? 'bg-gold-500' : 'bg-emerald-500';
const colorBg = (i) => i % 3 === 0 ? 'bg-primary-50 dark:bg-primary-500/15' : i % 3 === 1 ? 'bg-gold-50 dark:bg-gold-500/15' : 'bg-emerald-50 dark:bg-emerald-500/15';

export default function Programs() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === 'fa';
  const { data: programs, loading } = useApi('/api/programs');

  const defaultPrograms = [
    {
      _id: '1',
      title: 'نوبت صبح‌گاهی — پایه ۱-۶', titleEn: 'Morning Shift — Grade 1-6',
      description: 'تدریس پایه اول تا ششم در نوبت صبح از ساعت ۷ صبح الی ۱۲ ظهر',
      descriptionEn: 'Grades 1 to 6 taught in morning shift from 7 AM to 12 PM',
      ageGroup: '۷ تا ۱۲ سال', ageGroupEn: '7 to 12 years',
      duration: 'نوبت صبح', durationEn: 'Morning Shift',
      features: ['ریاضی', 'علوم', 'دری', 'انگلیسی', 'دینیات', 'هنر'],
      featuresEn: ['Mathematics', 'Science', 'Dari', 'English', 'Islamic Studies', 'Art'],
    },
    {
      _id: '2',
      title: 'نوبت عصر — پایه ۷-۹', titleEn: 'Afternoon Shift — Grade 7-9',
      description: 'تدریس پایه هفتم تا نهم در نوبت عصر از ساعت ۱۲:۳۰ الی ۱۷:۳۰',
      descriptionEn: 'Grades 7 to 9 taught in afternoon shift from 12:30 PM to 5:30 PM',
      ageGroup: '۱۳ تا ۱۵ سال', ageGroupEn: '13 to 15 years',
      duration: 'نوبت عصر', durationEn: 'Afternoon Shift',
      features: ['فیزیک', 'کیمیا', 'بیولوژی', 'ریاضی', 'زبان انگلیسی', 'تاریخ'],
      featuresEn: ['Physics', 'Chemistry', 'Biology', 'Math', 'English', 'History'],
    },
    {
      _id: '3',
      title: 'نوبت شبانه — پایه ۱۰-۱۲', titleEn: 'Evening Shift — Grade 10-12',
      description: 'تدریس پایه دهم تا دوازدهم در نوبت شبانه از ساعت ۶ عصر الی ۱۰ شب',
      descriptionEn: 'Grades 10 to 12 taught in evening shift from 6 PM to 10 PM',
      ageGroup: '۱۶ تا ۱۹ سال', ageGroupEn: '16 to 19 years',
      duration: 'نوبت شبانه', durationEn: 'Evening Shift',
      features: ['ریاضی پیشرفته', 'فیزیک', 'کیمیا', 'زیست', 'آمادگی کانکور'],
      featuresEn: ['Advanced Math', 'Physics', 'Chemistry', 'Biology', 'University Prep'],
    },
  ];

  const list = (programs && programs.length > 0) ? programs : defaultPrograms;

  return (
    <div>
      <div className="page-hero">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 end-10 w-64 h-64 rounded-full bg-white/[.03]" />
        </div>
        <div className="relative">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-blue-300 mb-4">
            {isFa ? 'برنامه‌های درسی' : 'Academic Programs'}
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">{t('programs.title')}</h1>
          <p className="text-lg text-blue-200/80 max-w-lg mx-auto leading-relaxed">{t('programs.subtitle')}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-[3px] border-primary-200 dark:border-primary-500/30 border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin" />
            </div>
          ) : list.length === 0 ? (
            <p className="text-center text-body-muted py-20">{t('admin.noItems')}</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {list.map((p, idx) => {
                const features = (isFa ? p.features : p.featuresEn || p.features) || [];
                return (
                  <div key={p._id} className="card overflow-hidden transition-all duration-300 hover:-translate-y-1">
                    {/* Color accent bar */}
                    <div className={`h-1.5 ${colorBar(idx)}`} />
                    <div className="p-8">
                      {/* Icon */}
                      <div className={`w-12 h-12 ${colorBg(idx)} rounded-xl flex items-center justify-center mb-5`}>
                        <GraduationCap className={`w-6 h-6 ${idx % 3 === 0 ? 'text-primary-600 dark:text-primary-300' : idx % 3 === 1 ? 'text-gold-600 dark:text-gold-400' : 'text-emerald-600 dark:text-emerald-400'}`} />
                      </div>

                      <h3 className="text-lg font-bold text-body-strong mb-3 leading-snug">
                        {isFa ? p.title : p.titleEn || p.title}
                      </h3>
                      <p className="text-body-muted text-sm leading-relaxed mb-6">
                        {isFa ? p.description : p.descriptionEn || p.description}
                      </p>

                      {/* Meta */}
                      <div className="flex flex-wrap gap-4 mb-6 text-sm">
                        <div className="flex items-center gap-2 text-body">
                          <Users className="w-4 h-4 text-primary-500 dark:text-primary-400 flex-shrink-0" />
                          <span>{isFa ? p.ageGroup : p.ageGroupEn || p.ageGroup}</span>
                        </div>
                        <div className="flex items-center gap-2 text-body">
                          <Clock className="w-4 h-4 text-primary-500 dark:text-primary-400 flex-shrink-0" />
                          <span>{isFa ? p.duration : p.durationEn || p.duration}</span>
                        </div>
                      </div>

                      {/* Features */}
                      {features.length > 0 && (
                        <div className="border-t border-border-subtle pt-5">
                          <p className="text-xs font-semibold text-body-muted uppercase tracking-wider mb-3">{t('programs.features')}</p>
                          <ul className="grid grid-cols-2 gap-2">
                            {features.map((f, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm text-body">
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 flex-shrink-0" />
                                <span className="truncate">{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
