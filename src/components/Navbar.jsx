import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, ChevronDown, GraduationCap, Sun, Moon } from 'lucide-react';
import i18n from '../i18n/index.js';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Navbar() {
  const { t } = useTranslation();
  const { theme, toggle: toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); setLangOpen(false); }, [pathname]);

  useEffect(() => {
    const handler = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('lang', lang);
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    setLangOpen(false);
  };

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/programs', label: t('nav.programs') },
    { to: '/teachers', label: t('nav.teachers') },
    { to: '/news', label: t('nav.news') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/events', label: t('nav.events') },
    { to: '/admissions', label: t('nav.admissions') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const isLight = scrolled || !isHome;
  const navBg = isLight
    ? 'bg-surface-raised/95 dark:bg-surface-raised/90 backdrop-blur-xl shadow-elevation-2 border-b border-border-subtle/60 dark:border-border-subtle/40'
    : 'bg-transparent';
  const logoWrapBg = isLight
    ? 'bg-primary-600 shadow-sm'
    : 'bg-white/[.15]';

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-350 ${navBg}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[4.5rem]">
          {/* Logo */}
          <Link
            to="/"
            className={`flex items-center gap-2.5 font-bold text-lg transition-colors duration-300 ${
              isLight ? 'text-primary-800 dark:text-body-strong' : 'text-white'
            }`}
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${logoWrapBg}`}>
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="hidden sm:inline text-sm tracking-tight">
              {t('nav.home') === 'خانه' ? 'لیسه عبدالرحیم شهید' : 'Abdul Rahim Shahid HS'}
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden xl:flex items-center gap-0.5">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `relative px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 inline-block ${
                      isActive
                        ? isLight
                          ? 'text-primary-700 bg-primary-50 dark:bg-primary-500/15 dark:text-primary-300'
                          : 'text-white bg-white/[.12]'
                        : isLight
                          ? 'text-body dark:text-body-muted hover:text-primary-700 dark:hover:text-primary-300 hover:bg-surface-sunken dark:hover:bg-white/[.05]'
                          : 'text-white/80 hover:text-white hover:bg-white/[.08]'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-1">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`p-2 rounded-lg transition-all duration-200 ${
                isLight
                  ? 'text-body dark:text-body-muted hover:text-primary-700 dark:hover:text-primary-300 hover:bg-surface-sunken dark:hover:bg-white/[.05]'
                  : 'text-white/80 hover:text-white hover:bg-white/[.08]'
              }`}
            >
              {theme === 'dark'
                ? <Sun className="w-4 h-4" />
                : <Moon className="w-4 h-4" />}
            </button>

            {/* Language switcher */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                className={`flex items-center gap-1 px-2.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isLight
                    ? 'text-body dark:text-body-muted hover:text-primary-700 dark:hover:text-primary-300 hover:bg-surface-sunken dark:hover:bg-white/[.05]'
                    : 'text-white/80 hover:text-white hover:bg-white/[.08]'
                }`}
                aria-label="Change language"
              >
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline text-xs">{i18n.language === 'fa' ? 'FA' : 'EN'}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
              </button>
              {langOpen && (
                <div className="absolute top-full mt-1 end-0 bg-surface-raised rounded-xl shadow-elevation-3 border border-border-subtle overflow-hidden min-w-[130px] z-50 animate-scale-in origin-top-right">
                  <button
                    onClick={() => changeLanguage('fa')}
                    className={`w-full text-start px-4 py-2.5 text-sm transition-colors hover:bg-surface-sunken ${
                      i18n.language === 'fa' ? 'text-primary-700 dark:text-primary-300 font-semibold bg-primary-50/50 dark:bg-primary-500/10' : 'text-body'
                    }`}
                  >
                    فارسی
                  </button>
                  <button
                    onClick={() => changeLanguage('en')}
                    className={`w-full text-start px-4 py-2.5 text-sm transition-colors hover:bg-surface-sunken ${
                      i18n.language === 'en' ? 'text-primary-700 dark:text-primary-300 font-semibold bg-primary-50/50 dark:bg-primary-500/10' : 'text-body'
                    }`}
                  >
                    English
                  </button>
                </div>
              )}
            </div>

            {/* CTA — Enroll */}
            <Link
              to="/admissions"
              className={`hidden lg:inline-flex btn-primary text-[13px] !py-2 !px-4 ml-1 ${!isLight ? '!bg-white !text-primary-800 !shadow-none hover:!bg-gray-100' : ''}`}
            >
              {t('nav.admissions')}
            </Link>

            {/* Mobile menu toggle */}
            <button
              className={`xl:hidden p-2 rounded-lg transition-colors duration-200 ${
                isLight
                  ? 'text-body dark:text-body-muted hover:bg-surface-sunken dark:hover:bg-white/[.05]'
                  : 'text-white/80 hover:bg-white/[.08]'
              }`}
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`xl:hidden overflow-hidden transition-all duration-300 ${
            open ? 'max-h-[32rem] opacity-100 mb-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-surface-raised rounded-2xl shadow-elevation-3 border border-border-subtle py-2">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `block px-5 py-3 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-500/15 text-primary-700 dark:text-primary-300 border-l-2 border-primary-600'
                      : 'text-body hover:bg-surface-sunken hover:text-primary-700 dark:hover:text-primary-300'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
