import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { useToast } from '../../context/ToastContext';

export default function Categories() {
  const [cats,      setCats]      = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form,      setForm]      = useState({ categoryName: '', description: '' });
  const [editing,   setEditing]   = useState(null);
  const { showToast } = useToast();

  const load = () => { API.get('/categories').then(r => setCats(r.data)).catch(() => {}); };
  useEffect(load, []);

  const openAdd  = () => { setForm({ categoryName: '', description: '' }); setEditing(null); setShowModal(true); };
  const openEdit = (c) => { setForm({ categoryName: c.categoryName, description: c.description }); setEditing(c._id); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) await API.put(`/categories/${editing}`, form);
      else         await API.post('/categories', form);
      showToast(editing ? 'Category updated' : 'Category created');
      setShowModal(false); load();
    } catch (err) { showToast(err.response?.data?.error || 'Error', 'error'); }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"?`)) return;
    try { await API.delete(`/categories/${id}`); showToast('Category deleted'); load(); }
    catch { showToast('Delete failed', 'error'); }
  };

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-title">Categories</div>
        <button className="btn-primary" onClick={openAdd}>+ Add Category</button>
      </div>

      <div className="data-table">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Description</th><th>Actions</th></tr></thead>
            <tbody>
              {cats.map(c => (
                <tr key={c._id}>
                  <td style={{ fontWeight: 500 }}>{c.categoryName}</td>
                  <td style={{ color: 'var(--muted)' }}>{c.description || '—'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => openEdit(c)}>Edit</button>
                      <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: 12, color: 'var(--red)', borderColor: 'var(--red)' }} onClick={() => handleDelete(c._id, c.categoryName)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div className="card" style={{ width: 400 }}>
            <h3 style={{ marginBottom: 20, fontWeight: 500 }}>{editing ? 'Edit' : 'Add'} Category</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group"><label>Name</label><input required value={form.categoryName} onChange={e => setForm({...form, categoryName: e.target.value})} /></div>
              <div className="form-group"><label>Description</label><input value={form.description} onChange={e => setForm({...form, description: e.target.value})} /></div>
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>{editing ? 'Update' : 'Create'}</button>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
