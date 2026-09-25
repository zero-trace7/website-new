import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { api, useApi } from '../../hooks/useApi.js';
import AdminCrud from '../components/AdminCrud.jsx';
import ImageUpload from '../components/ImageUpload.jsx';

export default function ManageTeachers() {
  const { t } = useTranslation();
  const { data, loading, refetch } = useApi('/api/teachers/all');
  const [items, setItems] = useState([]);

  useEffect(() => { if (data) setItems(data); }, [data]);

  const handleAdd = async (form) => {
    await api.post('/api/teachers', form);
    refetch();
  };

  const handleUpdate = async (id, form) => {
    await api.put(`/api/teachers/${id}`, form);
    refetch();
  };

  const handleDelete = async (id) => {
    await api.delete(`/api/teachers/${id}`);
    refetch();
  };

  const columns = [
    { key: 'image', label: t('admin.image'), render: (item) => item.image
      ? <img src={item.image} className="w-10 h-10 rounded-lg object-cover" alt="" />
      : <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-500/20 flex items-center justify-center text-primary-600 dark:text-primary-300 font-bold">{item.name?.charAt(0)}</div>
    },
    { key: 'name', label: t('admin.title') },
    { key: 'subject', label: t('teachers.subject') },
    { key: 'experience', label: t('teachers.experience') },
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
          <input name="name" value={form.name || ''} onChange={onChange} className="form-input" placeholder="نام معلم" />
        </div>
        <div>
          <label className="form-label">{t('admin.title')} (English)</label>
          <input name="nameEn" value={form.nameEn || ''} onChange={onChange} className="form-input" placeholder="Teacher name" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">{t('teachers.subject')} (فارسی)</label>
          <input name="subject" value={form.subject || ''} onChange={onChange} className="form-input" placeholder="درس" />
        </div>
        <div>
          <label className="form-label">{t('teachers.subject')} (English)</label>
          <input name="subjectEn" value={form.subjectEn || ''} onChange={onChange} className="form-input" placeholder="Subject" />
        </div>
      </div>
      <div>
        <label className="form-label">{t('admin.description')} (فارسی)</label>
        <textarea name="bio" value={form.bio || ''} onChange={onChange} rows={2} className="form-input resize-none" />
      </div>
      <div>
        <label className="form-label">{t('admin.descriptionEn')}</label>
        <textarea name="bioEn" value={form.bioEn || ''} onChange={onChange} rows={2} className="form-input resize-none" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">{t('teachers.experience')}</label>
          <input name="experience" type="number" value={form.experience || ''} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label className="form-label">{t('admin.order')}</label>
          <input name="order" type="number" value={form.order || 0} onChange={onChange} className="form-input" />
        </div>
      </div>
      <ImageUpload label={t('admin.image')} value={form.image || ''} onChange={(url) => onChange({ target: { name: 'image', value: url } })} />
      <div>
        <label className="form-label">Email</label>
        <input name="email" type="email" value={form.email || ''} onChange={onChange} className="form-input" />
      </div>
      <div>
        <label className="form-label">SEO URL slug (optional)</label>
        <input
          name="slug"
          value={form.slug || ''}
          onChange={onChange}
          className="form-input"
          placeholder="shir-hussain-burjgiwal"
          dir="ltr"
        />
        <p className="text-xs text-body-muted mt-1">
          آدرس صفحه معلم: /teachers/&lt;slug&gt; — در صورت خالی بودن به‌صورت خودکار ساخته می‌شود.
        </p>
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" name="active" checked={form.active !== false} onChange={onChange} className="rounded" />
        <span className="text-sm font-medium text-body">{t('admin.active')}</span>
      </label>
    </>
  );

  return (
    <AdminCrud
      title={t('admin.manageTeachers')}
      items={items}
      loading={loading}
      onAdd={handleAdd}
      onUpdate={handleUpdate}
      onDelete={handleDelete}
      renderForm={renderForm}
      columns={columns}
    />
  );
}
