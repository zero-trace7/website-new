import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, ArrowRight } from 'lucide-react';

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-base px-4">
      <div className="text-center">
        <div className="text-8xl md:text-9xl font-black text-primary-100 dark:text-primary-500/20 tracking-tight mb-2">404</div>
        <div className="w-16 h-1 bg-primary-200 dark:bg-primary-500/40 rounded-full mx-auto mb-6" />
        <h1 className="text-xl md:text-2xl font-bold text-primary-900 dark:text-body-strong mb-3 tracking-tight">
          {t('common.notFound')}
        </h1>
        <p className="text-body-muted text-sm mb-8 max-w-sm mx-auto leading-relaxed">
          {t('common.notFound') === 'Page not found' || t('common.notFound') === 'صفحه پیدا نشد'
            ? 'The page you are looking for does not exist or has been moved.'
            : ''}
        </p>
        <Link to="/" className="btn-primary inline-flex">
          <Home className="w-4 h-4" />
          {t('common.backHome')}
        </Link>
      </div>
    </div>
  );
}
