import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Save, CheckCircle, Plus, Trash2 } from 'lucide-react';
import { api, useApi } from '../../hooks/useApi.js';

export default function ManageAdmissions() {
  const { t } = useTranslation();
  const { data, loading } = useApi('/api/admissions');
  const [form, setForm] = useState({ requirements: [], requirementsEn: [], steps: [], contactEmail: '', contactPhone: '', notes: '', notesEn: '', deadline: '', active: true });
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) setForm({
      requirements: data.requirements || [],
      requirementsEn: data.requirementsEn || [],
      steps: data.steps || [],
      contactEmail: data.contactEmail || '',
      contactPhone: data.contactPhone || '',
      notes: data.notes || '',
      notesEn: data.notesEn || '',
      deadline: data.deadline ? data.deadline.substring(0, 10) : '',
      active: data.active !== false,
    });
  }, [data]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const addReq = (field) => setForm(prev => ({ ...prev, [field]: [...(prev[field] || []), ''] }));
  const updateReq = (field, idx, val) => setForm(prev => ({ ...prev, [field]: prev[field].map((r, i) => i === idx ? val : r) }));
  const removeReq = (field, idx) => setForm(prev => ({ ...prev, [field]: prev[field].filter((_, i) => i !== idx) }));

  const addStep = () => setForm(prev => ({ ...prev, steps: [...prev.steps, { title: '', titleEn: '', description: '', descriptionEn: '' }] }));
  const updateStep = (idx, key, val) => setForm(prev => ({ ...prev, steps: prev.steps.map((s, i) => i === idx ? { ...s, [key]: val } : s) }));
  const removeStep = (idx) => setForm(prev => ({ ...prev, steps: prev.steps.filter((_, i) => i !== idx) }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/api/admissions', form);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch { alert(t('admin.error')); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black text-body-strong">{t('admin.manageAdmissions')}</h1>
        <button onClick={handleSave} disabled={saving} className="btn-primary">
          {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
          {t('admin.save')}
        </button>
      </div>
      {saved && <div className="mb-6 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 rounded-xl p-4 flex items-center gap-3 text-emerald-700 dark:text-emerald-200"><CheckCircle className="w-5 h-5" /> {t('admin.saved')}</div>}

      <div className="space-y-6">
        {/* Contact & Deadline */}
        <div className="bg-surface-raised rounded-2xl shadow-sm border border-border-subtle p-6">
          <h2 className="font-bold text-body-strong mb-4">Contact & Deadline</h2>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="form-label">Contact Email</label>
              <input name="contactEmail" value={form.contactEmail} onChange={handleChange} className="form-input" type="email" />
            </div>
            <div>
              <label className="form-label">Contact Phone</label>
              <input name="contactPhone" value={form.contactPhone} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="form-label">{t('admissions.deadline')}</label>
              <input name="deadline" value={form.deadline} onChange={handleChange} className="form-input" type="date" />
            </div>
          </div>
        </div>

        {/* Requirements */}
        <div className="bg-surface-raised rounded-2xl shadow-sm border border-border-subtle p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-body-strong">{t('admissions.requirements')}</h2>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {['requirements', 'requirementsEn'].map((field, fi) => (
              <div key={field}>
                <div className="flex items-center justify-between mb-2">
                  <label className="form-label mb-0">{fi === 0 ? 'فارسی' : 'English'}</label>
                  <button onClick={() => addReq(field)} className="text-xs text-primary-600 dark:text-primary-300 hover:text-primary-700 dark:hover:text-primary-200 flex items-center gap-1"><Plus className="w-3 h-3" /> Add</button>
                </div>
                <div className="space-y-2">
                  {(form[field] || []).map((req, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input value={req} onChange={(e) => updateReq(field, idx, e.target.value)} className="form-input flex-1" />
                      <button onClick={() => removeReq(field, idx)} className="p-2 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/15 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="bg-surface-raised rounded-2xl shadow-sm border border-border-subtle p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-body-strong">{t('admissions.steps')}</h2>
            <button onClick={addStep} className="btn-primary py-2 px-4 text-sm"><Plus className="w-4 h-4" /> Add Step</button>
          </div>
          <div className="space-y-4">
            {form.steps.map((step, idx) => (
              <div key={idx} className="bg-surface-sunken rounded-xl p-4 border border-border-subtle">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-body text-sm">Step {idx + 1}</span>
                  <button onClick={() => removeStep(idx)} className="p-1.5 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/15 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="form-label text-xs">Title (فارسی)</label>
                    <input value={step.title} onChange={(e) => updateStep(idx, 'title', e.target.value)} className="form-input py-2" />
                  </div>
                  <div>
                    <label className="form-label text-xs">Title (English)</label>
                    <input value={step.titleEn} onChange={(e) => updateStep(idx, 'titleEn', e.target.value)} className="form-input py-2" />
                  </div>
                  <div>
                    <label className="form-label text-xs">Description (فارسی)</label>
                    <textarea value={step.description} onChange={(e) => updateStep(idx, 'description', e.target.value)} rows={2} className="form-input resize-none py-2" />
                  </div>
                  <div>
                    <label className="form-label text-xs">Description (English)</label>
                    <textarea value={step.descriptionEn} onChange={(e) => updateStep(idx, 'descriptionEn', e.target.value)} rows={2} className="form-input resize-none py-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
