import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api, useApi } from '../../hooks/useApi.js';
import AdminCrud from '../components/AdminCrud.jsx';
import ImageUpload from '../components/ImageUpload.jsx';

export default function ManageHeroSliders() {
  const { t } = useTranslation();
  const { data, loading, refetch } = useApi('/api/hero-sliders/all');
  const [items, setItems] = useState([]);
  useEffect(() => { if (data) setItems(data); }, [data]);

  const columns = [
    {
      key: 'imageUrl',
      label: t('admin.image'),
      render: (item) => (
        <img src={item.imageUrl} alt="" className="w-20 h-14 rounded-lg object-cover" />
      ),
    },
    { key: 'title', label: t('admin.title') },
    { key: 'subtitle', label: t('admin.subtitle') },
    { key: 'sortOrder', label: t('admin.order') },
    {
      key: 'isActive',
      label: t('admin.isActive'),
      render: (item) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.isActive ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-surface-sunken text-body-muted'}`}>
          {item.isActive ? t('admin.active') : t('admin.inactive')}
        </span>
      ),
    },
  ];

  const renderForm = (form, onChange) => (
    <>
      <ImageUpload
        label={t('admin.image') + ' *'}
        value={form.imageUrl || ''}
        onChange={(url) => onChange({ target: { name: 'imageUrl', value: url } })}
      />
      <div>
        <label className="form-label">{t('admin.title')}</label>
        <input name="title" value={form.title || ''} onChange={onChange} className="form-input" placeholder={t('admin.title')} />
      </div>
      <div>
        <label className="form-label">{t('admin.subtitle')}</label>
        <input name="subtitle" value={form.subtitle || ''} onChange={onChange} className="form-input" placeholder={t('admin.subtitle')} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">{t('admin.buttonText')}</label>
          <input name="buttonText" value={form.buttonText || ''} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label className="form-label">{t('admin.buttonLink')}</label>
          <input name="buttonLink" value={form.buttonLink || ''} onChange={onChange} className="form-input" placeholder="/about" />
        </div>
      </div>
      <div>
        <label className="form-label">{t('admin.order')}</label>
        <input name="sortOrder" type="number" value={form.sortOrder || 0} onChange={onChange} className="form-input" />
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" name="isActive" checked={form.isActive !== false} onChange={onChange} className="rounded" />
        <span className="text-sm font-medium text-body">{t('admin.active')}</span>
      </label>
    </>
  );

  return (
    <AdminCrud
      title={t('admin.manageSliders')}
      items={items}
      loading={loading}
      onAdd={(f) => { api.post('/api/hero-sliders', f).then(refetch); }}
      onUpdate={(id, f) => { api.put(`/api/hero-sliders/${id}`, f).then(refetch); }}
      onDelete={(id) => { api.delete(`/api/hero-sliders/${id}`).then(refetch); }}
      renderForm={renderForm}
      columns={columns}
    />
  );
}
