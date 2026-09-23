import { useTranslation } from 'react-i18next';
import { CheckCircle, FileText, Calendar, Phone, Mail, ChevronRight, ClipboardCheck, Clock } from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import { useApi } from '../hooks/useApi.js';

export default function Admissions() {
  const { t, i18n } = useTranslation();
  const isFa = i18n.language === 'fa';
  const { data } = useApi('/api/admissions');

  const defaultSteps = [
    { title: 'تکمیل فرم', titleEn: 'Complete Form', description: 'فرم ثبت‌نام آنلاین را تکمیل کنید', descriptionEn: 'Complete the online registration form' },
    { title: 'ارسال مدارک', titleEn: 'Submit Documents', description: 'مدارک لازم را بارگذاری کنید', descriptionEn: 'Upload the required documents' },
    { title: 'آزمون ورودی', titleEn: 'Entrance Exam', description: 'در آزمون ورودی شرکت کنید', descriptionEn: 'Take the entrance examination' },
    { title: 'مصاحبه', titleEn: 'Interview', description: 'مصاحبه با والدین و دانش‌آموز', descriptionEn: 'Interview with parents and student' },
    { title: 'اعلام نتیجه', titleEn: 'Results', description: 'دریافت نتیجه نهایی پذیرش', descriptionEn: 'Receive final admission results' },
  ];

  const defaultRequirements = [
    isFa ? 'کارت ملی والدین' : 'Parents\' ID cards',
    isFa ? 'شناسنامه دانش‌آموز' : 'Student birth certificate',
    isFa ? 'کارنامه سال گذشته' : 'Previous year report card',
    isFa ? '۴ قطعه عکس پرسنلی' : '4 passport-size photos',
    isFa ? 'گواهی سلامت' : 'Health certificate',
  ];

  const steps = data?.steps?.length > 0 ? data.steps : defaultSteps;
  const requirements = (isFa ? data?.requirements : data?.requirementsEn || data?.requirements) || defaultRequirements;

  return (
    <div>
      <div className="page-hero">
        <div className="relative">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-blue-300 mb-4">
            {isFa ? 'پذیرش' : 'Admissions'}
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">{t('admissions.title')}</h1>
          <p className="text-lg text-blue-200/80 max-w-lg mx-auto leading-relaxed">{t('admissions.subtitle')}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Steps — 2 cols */}
            <div className="lg:col-span-2">
              <SectionTitle title={t('admissions.steps')} center={false} />
              <div className="space-y-3">
                {steps.map((step, i) => (
                  <div key={i} className="card p-5 flex items-start gap-5 transition-all duration-300 hover:-translate-x-0.5 rtl:hover:translate-x-0.5">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-sm shadow-primary-600/20">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-body-strong mb-1">
                        {isFa ? step.title : step.titleEn || step.title}
                      </h3>
                      <p className="text-sm text-body-muted leading-relaxed">
                        {isFa ? step.description : step.descriptionEn || step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Requirements */}
              <div className="card p-6">
                <h3 className="font-bold text-body-strong mb-4 flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-primary-50 dark:bg-primary-500/15 rounded-lg flex items-center justify-center">
                    <ClipboardCheck className="w-4 h-4 text-primary-600 dark:text-primary-300" />
                  </div>
                  {t('admissions.requirements')}
                </h3>
                <ul className="space-y-2.5">
                  {requirements.map((req, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm text-body">
                      <CheckCircle className="w-4 h-4 text-emerald-500 dark:text-emerald-400 flex-shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Deadline */}
              {data?.deadline && (
                <div className="card p-5 !bg-gradient-to-br from-amber-50 to-yellow-50 dark:!from-amber-500/10 dark:!to-yellow-500/5 !border-amber-200/60 dark:!border-amber-500/25">
                  <h3 className="font-bold text-amber-800 dark:text-amber-200 mb-2 flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-amber-100 dark:bg-amber-500/20 rounded-lg flex items-center justify-center">
                      <Clock className="w-4 h-4 text-amber-600 dark:text-amber-300" />
                    </div>
                    {t('admissions.deadline')}
                  </h3>
                  <p className="text-amber-700 dark:text-amber-100 font-semibold">
                    {new Date(data.deadline).toLocaleDateString(isFa ? 'fa-IR' : 'en-US')}
                  </p>
                </div>
              )}

              {/* Contact box */}
              <div className="card p-5 !bg-gradient-to-br from-primary-50 to-blue-50 dark:!from-primary-500/10 dark:!to-blue-500/5 !border-primary-200/60 dark:!border-primary-500/25">
                <h3 className="font-bold text-body-strong mb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-primary-100 dark:bg-primary-500/20 rounded-lg flex items-center justify-center">
                    <Phone className="w-4 h-4 text-primary-700 dark:text-primary-300" />
                  </div>
                  {t('admissions.contact')}
                </h3>
                <div className="space-y-2.5">
                  {data?.contactPhone && (
                    <a href={`tel:${data.contactPhone}`} className="flex items-center gap-2 text-sm text-primary-700 dark:text-primary-300 hover:text-primary-900 dark:hover:text-primary-200 transition-colors">
                      <Phone className="w-3.5 h-3.5 flex-shrink-0" /> {data.contactPhone}
                    </a>
                  )}
                  {data?.contactEmail && (
                    <a href={`mailto:${data.contactEmail}`} className="flex items-center gap-2 text-sm text-primary-700 dark:text-primary-300 hover:text-primary-900 dark:hover:text-primary-200 transition-colors">
                      <Mail className="w-3.5 h-3.5 flex-shrink-0" /> {data.contactEmail}
                    </a>
                  )}
                  {!data?.contactPhone && !data?.contactEmail && (
                    <p className="text-body-muted text-sm">+93 70 000 0000</p>
                  )}
                </div>
              </div>

              {/* CTA */}
              <a href="#" className="btn-primary w-full !py-3">
                {t('admissions.applyNow')} <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
