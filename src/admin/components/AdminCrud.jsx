import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Pencil, Trash2, X, Save, AlertTriangle, Search } from 'lucide-react';

export default function AdminCrud({
  title,
  items = [],
  loading,
  onAdd,
  onUpdate,
  onDelete,
  renderForm,
  columns,
  emptyMessage,
}) {
  const { t } = useTranslation();
  const [modal, setModal] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState('');

  const openAdd = () => { setForm({}); setModal({ mode: 'add' }); };
  const openEdit = (item) => { setForm({ ...item }); setModal({ mode: 'edit', item }); };
  const closeModal = () => { setModal(null); setForm({}); };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (modal.mode === 'add') await onAdd(form);
      else await onUpdate(modal.item._id, form);
      closeModal();
    } catch (err) {
      alert(err.response?.data?.message || t('admin.error'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await onDelete(id);
      setDeleteId(null);
    } catch {
      alert(t('admin.error'));
    }
  };

  const filtered = search
    ? items.filter(item =>
        columns.some(col => {
          const val = col.render ? col.render(item) : item[col.key];
          return String(val || '').toLowerCase().includes(search.toLowerCase());
        })
      )
    : items;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-black text-body-strong tracking-tight">{title}</h1>
        <div className="flex items-center gap-3">
          {items.length > 5 && (
            <div className="relative">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-body-faint" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="form-input pl-9 !w-48"
              />
            </div>
          )}
          <button onClick={openAdd} className="btn-primary btn-sm">
            <Plus className="w-4 h-4" />
            {t('admin.add')}
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface-raised rounded-xl border border-border-subtle overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-[3px] border-primary-200 dark:border-primary-500/30 border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-14 h-14 bg-surface-sunken rounded-2xl flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6 text-body-faint" />
            </div>
            <p className="text-base font-medium text-body-muted">
              {search ? 'No results found' : (emptyMessage || t('admin.noItems'))}
            </p>
            {search && (
              <button onClick={() => setSearch('')} className="text-sm text-primary-600 dark:text-primary-400 mt-2 hover:underline">
                Clear search
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  {columns.map(col => (
                    <th key={col.key}>{col.label}</th>
                  ))}
                  <th>{t('admin.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(item => (
                  <tr key={item._id}>
                    {columns.map(col => (
                      <td key={col.key}>
                        {col.render ? col.render(item) : item[col.key] ?? '—'}
                      </td>
                    ))}
                    <td>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEdit(item)}
                          className="p-1.5 rounded-lg text-body-faint hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/15 transition-colors"
                          title="Edit"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteId(item._id)}
                          className="p-1.5 rounded-lg text-body-faint hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/15 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Total count */}
      {!loading && items.length > 0 && (
        <p className="text-xs text-body-faint mt-3">
          {search ? `${filtered.length} of ${items.length} items` : `${items.length} total item${items.length !== 1 ? 's' : ''}`}
        </p>
      )}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-surface-raised rounded-2xl shadow-elevation-4 w-full max-w-lg max-h-[85vh] flex flex-col border border-border-subtle">
            <div className="flex items-center justify-between p-5 border-b border-border-subtle">
              <h2 className="font-bold text-body-strong">
                {modal.mode === 'add' ? t('admin.add') : t('admin.edit')}
              </h2>
              <button onClick={closeModal} className="p-1.5 hover:bg-surface-sunken rounded-lg transition-colors">
                <X className="w-4.5 h-4.5 text-body-muted" />
              </button>
            </div>
            <div className="p-5 space-y-4 overflow-y-auto flex-1">
              {renderForm(form, handleChange)}
            </div>
            <div className="flex justify-end gap-3 p-5 border-t border-border-subtle">
              <button onClick={closeModal} className="btn-outline btn-sm">
                {t('admin.cancel')}
              </button>
              <button onClick={handleSave} disabled={saving} className="btn-primary btn-sm">
                {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
                {t('admin.save')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-surface-raised rounded-2xl shadow-elevation-4 p-8 max-w-sm w-full text-center animate-scale-in border border-border-subtle">
            <div className="w-14 h-14 bg-red-100 dark:bg-red-500/15 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-7 h-7 text-red-500 dark:text-red-400" />
            </div>
            <h3 className="font-bold text-body-strong mb-2">{t('admin.confirmDelete')}</h3>
            <p className="text-sm text-body-muted mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="btn-outline flex-1 justify-center btn-sm"
              >
                {t('admin.cancel')}
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors"
              >
                {t('admin.delete')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
