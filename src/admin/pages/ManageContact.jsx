import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Save, CheckCircle } from 'lucide-react';
import { api, useApi } from '../../hooks/useApi.js';

export default function ManageContact() {
  const { t } = useTranslation();
  const { data, loading } = useApi('/api/content/contact');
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

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const keys = ['address', 'phone', 'email', 'hours', 'map_embed'];
      const payload = {};
      keys.forEach(k => {
        payload[k] = { value: form[k] || '', valueEn: form[`${k}_en`] || '', type: k === 'map_embed' ? 'html' : 'text' };
      });
      await api.put('/api/content/contact', payload);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch { alert(t('admin.error')); }
    finally { setSaving(false); }
  };

  const fields = [
    { key: 'address', label: 'Address / آدرس', biLingual: true },
    { key: 'phone', label: 'Phone / تلفن', biLingual: false },
    { key: 'email', label: 'Email', biLingual: false },
    { key: 'hours', label: 'Working Hours / ساعات کاری', biLingual: true },
    { key: 'map_embed', label: 'Google Maps Embed URL', biLingual: false, placeholder: 'https://www.google.com/maps/embed?pb=...' },
  ];

  if (loading) return <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black text-body-strong">{t('admin.manageContact')}</h1>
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
      <div className="bg-surface-raised rounded-2xl shadow-sm border border-border-subtle p-6 space-y-5">
        {fields.map(({ key, label, biLingual, placeholder }) => (
          biLingual ? (
            <div key={key} className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">{label} (فارسی)</label>
                <input name={key} value={form[key] || ''} onChange={handleChange} className="form-input" />
              </div>
              <div>
                <label className="form-label">{label} (English)</label>
                <input name={`${key}_en`} value={form[`${key}_en`] || ''} onChange={handleChange} className="form-input" />
              </div>
            </div>
          ) : (
            <div key={key}>
              <label className="form-label">{label}</label>
              <input name={key} value={form[key] || ''} onChange={handleChange} className="form-input" placeholder={placeholder} />
            </div>
          )
        ))}
      </div>
    </div>
  );
}
