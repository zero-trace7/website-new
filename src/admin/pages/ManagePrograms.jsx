import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api, useApi } from '../../hooks/useApi.js';
import AdminCrud from '../components/AdminCrud.jsx';
import ImageUpload from '../components/ImageUpload.jsx';

export default function ManagePrograms() {
  const { t } = useTranslation();
  const { data, loading, refetch } = useApi('/api/programs/all');
  const [items, setItems] = useState([]);
  useEffect(() => { if (data) setItems(data); }, [data]);

  const columns = [
    { key: 'title', label: t('admin.title'), render: (item) => <span className="font-medium">{item.title}</span> },
    { key: 'ageGroup', label: t('programs.ageGroup') },
    { key: 'duration', label: t('programs.duration') },
    { key: 'order', label: t('admin.order') },
    { key: 'active', label: t('admin.active'), render: (item) => (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.active ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-surface-sunken text-body-muted'}`}>
        {item.active ? t('admin.active') : t('admin.inactive')}
      </span>
    )},
  ];

  const renderForm = (form, onChange) => (
    <>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">{t('admin.title')} (فارسی)</label>
          <input name="title" value={form.title || ''} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label className="form-label">{t('admin.titleEn')}</label>
          <input name="titleEn" value={form.titleEn || ''} onChange={onChange} className="form-input" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">{t('admin.description')} (فارسی)</label>
          <textarea name="description" value={form.description || ''} onChange={onChange} rows={2} className="form-input resize-none" />
        </div>
        <div>
          <label className="form-label">{t('admin.descriptionEn')}</label>
          <textarea name="descriptionEn" value={form.descriptionEn || ''} onChange={onChange} rows={2} className="form-input resize-none" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">{t('programs.ageGroup')} (فارسی)</label>
          <input name="ageGroup" value={form.ageGroup || ''} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label className="form-label">{t('programs.ageGroup')} (English)</label>
          <input name="ageGroupEn" value={form.ageGroupEn || ''} onChange={onChange} className="form-input" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">{t('programs.duration')} (فارسی)</label>
          <input name="duration" value={form.duration || ''} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label className="form-label">{t('programs.duration')} (English)</label>
          <input name="durationEn" value={form.durationEn || ''} onChange={onChange} className="form-input" />
        </div>
      </div>
      <ImageUpload label={t('admin.image')} value={form.image || ''} onChange={(url) => onChange({ target: { name: 'image', value: url } })} />
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">{t('admin.order')}</label>
          <input name="order" type="number" value={form.order || 0} onChange={onChange} className="form-input" />
        </div>
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" name="active" checked={form.active !== false} onChange={onChange} className="rounded" />
        <span className="text-sm font-medium text-body">{t('admin.active')}</span>
      </label>
    </>
  );

  return (
    <AdminCrud
      title={t('admin.managePrograms')}
      items={items}
      loading={loading}
      onAdd={(f) => { api.post('/api/programs', f).then(refetch); }}
      onUpdate={(id, f) => { api.put(`/api/programs/${id}`, f).then(refetch); }}
      onDelete={(id) => { api.delete(`/api/programs/${id}`).then(refetch); }}
      renderForm={renderForm}
      columns={columns}
    />
  );
}
