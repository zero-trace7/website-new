import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api, useApi } from '../../hooks/useApi.js';
import AdminCrud from '../components/AdminCrud.jsx';
import ImageUpload from '../components/ImageUpload.jsx';

export default function ManageNews() {
  const { t } = useTranslation();
  const { data, loading, refetch } = useApi('/api/news/all');
  const [items, setItems] = useState([]);
  useEffect(() => { if (data) setItems(data); }, [data]);

  const columns = [
    { key: 'image', label: t('admin.image'), render: (item) => item.image
      ? <img src={item.image} className="w-12 h-10 rounded object-cover" alt="" />
      : <div className="w-12 h-10 rounded bg-surface-sunken flex items-center justify-center text-body-faint text-xs">—</div>
    },
    { key: 'title', label: t('admin.title'), render: (item) => <span className="font-medium">{item.title}</span> },
    { key: 'category', label: t('news.category') },
    { key: 'published', label: t('admin.published'), render: (item) => (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.published ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300'}`}>
        {item.published ? t('admin.published') : t('admin.draft')}
      </span>
    )},
    { key: 'publishDate', label: t('events.date'), render: (item) => item.publishDate ? new Date(item.publishDate).toLocaleDateString('fa-IR') : '—' },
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
          <label className="form-label">خلاصه (فارسی)</label>
          <textarea name="excerpt" value={form.excerpt || ''} onChange={onChange} rows={2} className="form-input resize-none" />
        </div>
        <div>
          <label className="form-label">Excerpt (English)</label>
          <textarea name="excerptEn" value={form.excerptEn || ''} onChange={onChange} rows={2} className="form-input resize-none" />
        </div>
      </div>
      <div>
        <label className="form-label">متن کامل (فارسی)</label>
        <textarea name="content" value={form.content || ''} onChange={onChange} rows={4} className="form-input resize-none" />
      </div>
      <div>
        <label className="form-label">Full Content (English)</label>
        <textarea name="contentEn" value={form.contentEn || ''} onChange={onChange} rows={4} className="form-input resize-none" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">{t('news.category')} (فارسی)</label>
          <input name="category" value={form.category || ''} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label className="form-label">{t('news.category')} (English)</label>
          <input name="categoryEn" value={form.categoryEn || ''} onChange={onChange} className="form-input" />
        </div>
      </div>
      <ImageUpload label={t('admin.image')} value={form.image || ''} onChange={(url) => onChange({ target: { name: 'image', value: url } })} />
      <div>
        <label className="form-label">{t('events.date')}</label>
        <input name="publishDate" type="date" value={form.publishDate ? form.publishDate.substring(0, 10) : ''} onChange={onChange} className="form-input" />
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" name="published" checked={form.published !== false} onChange={onChange} className="rounded" />
        <span className="text-sm font-medium text-body">{t('admin.published')}</span>
      </label>
    </>
  );

  return (
    <AdminCrud
      title={t('admin.manageNews')}
      items={items}
      loading={loading}
      onAdd={(f) => { api.post('/api/news', f).then(refetch); }}
      onUpdate={(id, f) => { api.put(`/api/news/${id}`, f).then(refetch); }}
      onDelete={(id) => { api.delete(`/api/news/${id}`).then(refetch); }}
      renderForm={renderForm}
      columns={columns}
    />
  );
}
