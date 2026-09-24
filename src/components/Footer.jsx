import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { GraduationCap, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import i18n from '../i18n/index.js';

function SocialIcon({ children, href, label }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 rounded-lg border border-white/[.08] hover:border-primary-400/60 hover:bg-primary-500/10 flex items-center justify-center transition-all duration-200 text-gray-400 hover:text-primary-300"
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const isFa = i18n.language === 'fa';

  const quickLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/programs', label: t('nav.programs') },
    { to: '/teachers', label: t('nav.teachers') },
    { to: '/news', label: t('nav.news') },
    { to: '/events', label: t('nav.events') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/admissions', label: t('nav.admissions') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const mid = Math.ceil(quickLinks.length / 2);
  const leftCol = quickLinks.slice(0, mid);
  const rightCol = quickLinks.slice(mid);

  return (
    <footer className="bg-primary-950 text-gray-400 border-t border-white/[.04]">
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-4 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand — 4 cols */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 text-white font-bold mb-4">
              <div className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary-400" />
              </div>
              <span className="text-lg">
                {isFa ? 'لیسه عبدالرحیم شهید' : 'Abdul Rahim Shahid HS'}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 mb-6 max-w-sm">
              {isFa
                ? 'یکی از بزرگترین مراکز آموزشی در غرب کابل با بیش از ۱۸۰۰۰ دانش‌آموز و ۳۰۰ آموزگار.'
                : 'One of the largest educational centers in West Kabul with over 18,000 students and 300 teachers.'}
            </p>

            {/* Contact info */}
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-primary-300/70 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">{isFa ? 'دشت برچی، غرب کابل، افغانستان' : 'Dasht-e Barchi, West Kabul, Afghanistan'}</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-primary-300/70 flex-shrink-0" />
                <span className="text-gray-400" dir="ltr">+93 70 000 0000</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-primary-300/70 flex-shrink-0" />
                <span className="text-gray-400">info@arshs.edu.af</span>
              </li>
            </ul>

            {/* Social */}
            <div className="flex items-center gap-2">
              <SocialIcon href="#" label="Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </SocialIcon>
              <SocialIcon href="#" label="Twitter">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </SocialIcon>
              <SocialIcon href="#" label="Facebook">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </SocialIcon>
              <SocialIcon href="#" label="YouTube">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29.94 29.94 0 0 0 1 11.75a29.94 29.94 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29.94 29.94 0 0 0 .46-5.25 29.94 29.94 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              </SocialIcon>
            </div>
          </div>

          {/* Quick Links — 2 cols each */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-sm mb-5 tracking-wide uppercase">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2.5">
              {leftCol.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-gray-400 hover:text-white transition-colors duration-150">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-sm mb-5 tracking-wide uppercase">&nbsp;</h3>
            <ul className="space-y-2.5">
              {rightCol.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-gray-400 hover:text-white transition-colors duration-150">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter — 4 cols */}
          <div className="lg:col-span-4">
            <h3 className="text-white font-semibold text-sm mb-5 tracking-wide uppercase">{t('footer.newsletter')}</h3>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">{t('footer.newsletterDesc')}</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder={t('footer.emailPlaceholder')}
                className="flex-1 bg-white/[.06] border border-white/[.08] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary-500/50 focus:bg-white/[.1] transition-all duration-200"
              />
              <button
                type="submit"
                className="bg-primary-600 hover:bg-primary-500 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors duration-200"
              >
                {t('footer.subscribe')}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Website credit — appears on every page via global Footer */}
      <div className="border-t border-white/[.06]">
        <div
          dir="rtl"
          lang="fa"
          className="group max-w-7xl mx-auto px-4 py-4 flex flex-col items-center justify-center gap-1.5 text-center"
        >
          <span className="text-xs text-gray-500">
            ساخته شده توسط
          </span>
          <p className="text-sm leading-relaxed text-gray-400 font-medium [font-feature-settings:'ss01'] flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1">
            {['سید علی رضا سادات', 'مجتبی صفدری', 'مجتبی حسینی', 'ذکریا مومن زاده'].map(
              (name, idx, arr) => (
                <span key={name} className="inline-flex items-center">
                  <span className="text-gray-300 transition-all duration-300 hover:text-primary-300 hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.35)] cursor-default">
                    {name}
                  </span>
                  {idx < arr.length - 1 && (
                    <span className="text-gray-600 mr-1.5 select-none">
                      {idx === arr.length - 2 ? 'و' : '،'}
                    </span>
                  )}
                </span>
              )
            )}
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[.06]">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            &copy; {year} {isFa ? 'لیسه عبدالرحیم شهید' : 'Abdul Rahim Shahid HS'}. {t('footer.rights')}.
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/admin/login"
              className="text-xs text-gray-500 hover:text-white transition-colors duration-150 inline-flex items-center gap-1"
            >
              {t('nav.adminPanel')}
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
