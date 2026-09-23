import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api, useApi } from '../../hooks/useApi.js';
import AdminCrud from '../components/AdminCrud.jsx';
import ImageUpload from '../components/ImageUpload.jsx';

export default function ManageEvents() {
  const { t } = useTranslation();
  const { data, loading, refetch } = useApi('/api/events/all');
  const [items, setItems] = useState([]);
  useEffect(() => { if (data) setItems(data); }, [data]);

  const columns = [
    { key: 'title', label: t('admin.title'), render: (item) => <span className="font-medium">{item.title}</span> },
    { key: 'date', label: t('events.date'), render: (item) => item.date ? new Date(item.date).toLocaleDateString('fa-IR') : '—' },
    { key: 'location', label: t('events.location') },
    { key: 'published', label: t('admin.published'), render: (item) => (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.published ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300'}`}>
        {item.published ? t('admin.published') : t('admin.draft')}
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
          <label className="form-label">{t('events.date')}</label>
          <input name="date" type="datetime-local" value={form.date ? form.date.substring(0, 16) : ''} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label className="form-label">{t('events.location')} (فارسی)</label>
          <input name="location" value={form.location || ''} onChange={onChange} className="form-input" />
        </div>
      </div>
      <div>
        <label className="form-label">{t('events.location')} (English)</label>
        <input name="locationEn" value={form.locationEn || ''} onChange={onChange} className="form-input" />
      </div>
      <ImageUpload label={t('admin.image')} value={form.image || ''} onChange={(url) => onChange({ target: { name: 'image', value: url } })} />
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" name="published" checked={form.published !== false} onChange={onChange} className="rounded" />
        <span className="text-sm font-medium text-body">{t('admin.published')}</span>
      </label>
    </>
  );

  return (
    <AdminCrud
      title={t('admin.manageEvents')}
      items={items}
      loading={loading}
      onAdd={(f) => { api.post('/api/events', f).then(refetch); }}
      onUpdate={(id, f) => { api.put(`/api/events/${id}`, f).then(refetch); }}
      onDelete={(id) => { api.delete(`/api/events/${id}`).then(refetch); }}
      renderForm={renderForm}
      columns={columns}
    />
  );
}
