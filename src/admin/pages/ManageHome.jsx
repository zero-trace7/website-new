import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Save, CheckCircle } from 'lucide-react';
import { api, useApi } from '../../hooks/useApi.js';

export default function ManageHome() {
  const { t } = useTranslation();
  const { data, loading } = useApi('/api/content/home');
  const [form, setForm] = useState({});
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) {
      const flat = {};
      Object.entries(data).forEach(([k, v]) => {
        flat[k] = v.value || '';
        flat[`${k}_en`] = v.valueEn || '';
      });
      setForm(flat);
    }
  }, [data]);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {};
      const keys = ['hero_title', 'hero_subtitle', 'stats_students', 'stats_teachers', 'stats_years', 'stats_graduates', 'why_us_desc'];
      keys.forEach(k => {
        payload[k] = { value: form[k] || '', valueEn: form[`${k}_en`] || '', type: 'text' };
      });
      await api.put('/api/content/home', payload);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      alert(t('admin.error'));
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    { key: 'hero_title', label: 'Hero Title' },
    { key: 'hero_subtitle', label: 'Hero Subtitle' },
    { key: 'stats_students', label: 'Stats: Students Count' },
    { key: 'stats_teachers', label: 'Stats: Teachers Count' },
    { key: 'stats_years', label: 'Stats: Years' },
    { key: 'stats_graduates', label: 'Stats: Graduates' },
    { key: 'why_us_desc', label: 'Why Us Description', multiline: true },
  ];

  if (loading) return <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black text-body-strong">{t('admin.manageHome')}</h1>
        <button onClick={handleSave} disabled={saving} className="btn-primary">
          {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
          {t('admin.save')}
        </button>
      </div>

      {saved && (
        <div className="mb-6 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 rounded-xl p-4 flex items-center gap-3 text-emerald-700 dark:text-emerald-200">
          <CheckCircle className="w-5 h-5" /> {t('admin.saved')}
        </div>
      )}

      <div className="bg-surface-raised rounded-2xl shadow-sm border border-border-subtle p-6 space-y-6">
        {fields.map(({ key, label, multiline }) => (
          <div key={key} className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">{label} (فارسی)</label>
              {multiline ? (
                <textarea name={key} value={form[key] || ''} onChange={handleChange} rows={3} className="form-input resize-none" />
              ) : (
                <input name={key} value={form[key] || ''} onChange={handleChange} className="form-input" />
              )}
            </div>
            <div>
              <label className="form-label">{label} (English)</label>
              {multiline ? (
                <textarea name={`${key}_en`} value={form[`${key}_en`] || ''} onChange={handleChange} rows={3} className="form-input resize-none" />
              ) : (
                <input name={`${key}_en`} value={form[`${key}_en`] || ''} onChange={handleChange} className="form-input" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
