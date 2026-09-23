import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api, useApi } from '../../hooks/useApi.js';
import AdminCrud from '../components/AdminCrud.jsx';
import ImageUpload from '../components/ImageUpload.jsx';

export default function ManageGallery() {
  const { t } = useTranslation();
  const { data, loading, refetch } = useApi('/api/gallery/all');
  const [items, setItems] = useState([]);
  useEffect(() => { if (data) setItems(data); }, [data]);

  const columns = [
    { key: 'image', label: t('admin.image'), render: (item) => (
      <img src={item.image} alt="" className="w-16 h-12 rounded-lg object-cover" />
    )},
    { key: 'title', label: t('admin.title') },
    { key: 'category', label: t('news.category') },
    { key: 'order', label: t('admin.order') },
    { key: 'active', label: t('admin.active'), render: (item) => (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.active ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-surface-sunken text-body-muted'}`}>
        {item.active ? t('admin.active') : t('admin.inactive')}
      </span>
    )},
  ];

  const renderForm = (form, onChange) => (
    <>
      <ImageUpload
        label={t('admin.image') + ' *'}
        value={form.image || ''}
        onChange={(url) => onChange({ target: { name: 'image', value: url } })}
      />
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">{t('admin.title')} (دری)</label>
          <input name="title" value={form.title || ''} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label className="form-label">{t('admin.title')} (English)</label>
          <input name="titleEn" value={form.titleEn || ''} onChange={onChange} className="form-input" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">{t('news.category')} (دری)</label>
          <input name="category" value={form.category || ''} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label className="form-label">{t('news.category')} (English)</label>
          <input name="categoryEn" value={form.categoryEn || ''} onChange={onChange} className="form-input" />
        </div>
      </div>
      <div>
        <label className="form-label">{t('admin.order')}</label>
        <input name="order" type="number" value={form.order || 0} onChange={onChange} className="form-input" />
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" name="active" checked={form.active !== false} onChange={onChange} className="rounded" />
        <span className="text-sm font-medium text-body">{t('admin.active')}</span>
      </label>
    </>
  );

  return (
    <AdminCrud
      title={t('admin.manageGallery')}
      items={items}
      loading={loading}
      onAdd={(f) => { api.post('/api/gallery', f).then(refetch); }}
      onUpdate={(id, f) => { api.put(`/api/gallery/${id}`, f).then(refetch); }}
      onDelete={(id) => { api.delete(`/api/gallery/${id}`).then(refetch); }}
      renderForm={renderForm}
      columns={columns}
    />
  );
}
