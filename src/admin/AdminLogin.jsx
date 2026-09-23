import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { GraduationCap, Eye, EyeOff, LogIn, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminLogin() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async ({ email, password }) => {
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (e) {
      setError(e.response?.data?.message || t('admin.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center px-4 relative overflow-hidden">
      {/* Ambient elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -end-32 w-96 h-96 rounded-full bg-white/[.03] blur-3xl" />
        <div className="absolute -bottom-20 -start-20 w-72 h-72 rounded-full bg-gold-500/[.06] blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative w-full max-w-md">
        {/* Logo area */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-white/[.06] backdrop-blur-md border border-white/[.08] rounded-2xl flex items-center justify-center mx-auto mb-5">
            <GraduationCap className="w-8 h-8 text-primary-300" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">{t('admin.login')}</h1>
          <p className="text-blue-200/60 text-sm mt-1">Admin Management Panel</p>
        </div>

        {/* Card */}
        <div className="bg-surface-raised border border-border-subtle rounded-2xl shadow-elevation-4 p-8">
          {error && (
            <div className="mb-5 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-xl p-3.5 text-red-600 dark:text-red-300 text-sm flex items-center gap-2">
              <Shield className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="form-label">{t('admin.email')}</label>
              <input
                {...register('email', { required: true })}
                type="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="admin@school.com"
                dir="ltr"
              />
            </div>
            <div>
              <label className="form-label">{t('admin.password')}</label>
              <div className="relative">
                <input
                  {...register('password', { required: true })}
                  type={showPw ? 'text' : 'password'}
                  className={`form-input pe-11 ${errors.password ? 'error' : ''}`}
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute inset-y-0 end-0 pe-3.5 flex items-center text-body-muted hover:text-body-strong transition-colors"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full !py-3 text-sm disabled:opacity-60"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              {t('admin.loginBtn')}
            </button>
          </form>
        </div>

        <p className="text-center mt-6 text-xs text-blue-200/40">
          &copy; {new Date().getFullYear()} Abdul Rahim Shahid High School
        </p>
      </div>
    </div>
  );
}
