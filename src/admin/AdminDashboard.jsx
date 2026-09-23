import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Users, Newspaper, Calendar, Image, BookOpen, ArrowRight, Settings, Database, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';
import { useApi, api } from '../hooks/useApi.js';

function StatCard({ icon: Icon, title, value, to, color }) {
  return (
    <Link to={to} className="bg-surface-raised rounded-xl p-5 border border-border-subtle hover:shadow-elevation-2 transition-all duration-200 hover:-translate-y-0.5 group">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <ArrowRight className="w-4 h-4 text-body-faint group-hover:text-primary-500 group-hover:translate-x-0.5 transition-all" />
      </div>
      <p className="text-2xl font-black text-body-strong tracking-tight mb-0.5">{value ?? '—'}</p>
      <p className="text-xs text-body-muted font-medium">{title}</p>
    </Link>
  );
}

function QuickLink({ to, icon: Icon, label, color }) {
  return (
    <Link to={to} className="flex items-center gap-3 p-3.5 rounded-xl hover:bg-surface-sunken transition-colors border border-transparent hover:border-border-subtle">
      <div className={`w-9 h-9 ${color} rounded-lg flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-4.5 h-4.5 text-white" />
      </div>
      <span className="text-sm font-semibold text-body hover:text-primary-700 dark:hover:text-primary-300 transition-colors">{label}</span>
    </Link>
  );
}

export default function AdminDashboard() {
  const { t } = useTranslation();
  const { data: teachers, refetch: refetchT } = useApi('/api/teachers/all');
  const { data: news, refetch: refetchN } = useApi('/api/news/all');
  const { data: events, refetch: refetchE } = useApi('/api/events/all');
  const { data: gallery, refetch: refetchG } = useApi('/api/gallery/all');

  const [seeding, setSeeding] = useState(false);
  const [seedResult, setSeedResult] = useState(null);

  const handleSeed = async () => {
    setSeeding(true);
    setSeedResult(null);
    try {
      const { data } = await api.post('/api/seed');
      setSeedResult({ success: true, data });
      refetchT(); refetchN(); refetchE(); refetchG();
    } catch (err) {
      setSeedResult({ success: false, message: err.response?.data?.message || 'Error' });
    } finally {
      setSeeding(false);
    }
  };

  const adminLinks = [
    { to: '/admin/teachers', icon: Users, label: t('admin.manageTeachers'), color: 'bg-blue-500' },
    { to: '/admin/news', icon: Newspaper, label: t('admin.manageNews'), color: 'bg-purple-500' },
    { to: '/admin/events', icon: Calendar, label: t('admin.manageEvents'), color: 'bg-emerald-500' },
    { to: '/admin/gallery', icon: Image, label: t('admin.manageGallery'), color: 'bg-amber-500' },
    { to: '/admin/programs', icon: BookOpen, label: t('admin.managePrograms'), color: 'bg-indigo-500' },
    { to: '/admin/contact', icon: Settings, label: t('admin.manageContact'), color: 'bg-rose-500' },
  ];

  const totalEmpty = [teachers, news, events, gallery].filter(d => !d || d.length === 0).length;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-body-strong tracking-tight">{t('admin.dashboard')}</h1>
          <p className="text-sm text-body-muted mt-0.5">Abdul Rahim Shahid HS — Management System</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-500/15 rounded-lg text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
          <TrendingUp className="w-3.5 h-3.5" />
          Active
        </div>
      </div>

      {/* Seed database */}
      {totalEmpty > 0 && (
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-500/10 dark:to-orange-500/5 border border-amber-200/60 dark:border-amber-500/20 rounded-2xl p-5 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-amber-100 dark:bg-amber-500/15 rounded-xl flex items-center justify-center flex-shrink-0">
              <Database className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-amber-900 dark:text-amber-200 mb-1 text-sm">Database is Empty</h3>
              <p className="text-amber-700 dark:text-amber-200/80 text-sm mb-3 leading-relaxed">
                {totalEmpty} section{totalEmpty > 1 ? 's' : ''} still need content. Click below to seed the database with default data.
              </p>
              <button
                onClick={handleSeed}
                disabled={seeding}
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors disabled:opacity-60"
              >
                {seeding ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Database className="w-4 h-4" />
                )}
                {seeding ? 'Seeding...' : 'Seed Database'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Seed result */}
      {seedResult && (
        <div className={`rounded-xl p-4 mb-6 flex items-start gap-3 text-sm ${
          seedResult.success
            ? 'bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 text-emerald-800 dark:text-emerald-200'
            : 'bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/25 text-red-800 dark:text-red-200'
        }`}>
          {seedResult.success ? <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" /> : <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />}
          <p className="font-semibold">{seedResult.success ? seedResult.data?.message : seedResult.message}</p>
        </div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Users} color="bg-blue-500" title={t('admin.totalTeachers')} value={teachers?.length} to="/admin/teachers" />
        <StatCard icon={Newspaper} color="bg-purple-500" title={t('admin.totalNews')} value={news?.length} to="/admin/news" />
        <StatCard icon={Calendar} color="bg-emerald-500" title={t('admin.totalEvents')} value={events?.length} to="/admin/events" />
        <StatCard icon={Image} color="bg-amber-500" title={t('admin.totalGallery')} value={gallery?.length} to="/admin/gallery" />
      </div>

      {/* Quick access */}
      <div className="bg-surface-raised rounded-xl border border-border-subtle p-5">
        <h2 className="text-base font-bold text-body-strong mb-4">Quick Access</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
          {adminLinks.map((link) => (
            <QuickLink key={link.to} {...link} />
          ))}
        </div>
      </div>
    </div>
  );
}
