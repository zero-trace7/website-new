import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import fa from './locales/fa.json';

const savedLang = localStorage.getItem('lang') || 'fa';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fa: { translation: fa },
    },
    lng: savedLang,
    fallbackLng: 'fa',
    interpolation: { escapeValue: false },
  });

// Set HTML dir and lang on init
document.documentElement.dir = savedLang === 'fa' ? 'rtl' : 'ltr';
document.documentElement.lang = savedLang;
document.documentElement.style.fontFamily =
  savedLang === 'fa' ? "'Vazirmatn', Tahoma, sans-serif" : "'Inter', system-ui, sans-serif";

export default i18n;
