import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { useToast } from '../../context/ToastContext';

const fmt = n => '₹' + Number(n).toLocaleString('en-IN');
const EMPTY = { name: '', categoryId: '', price: '', stock: '', description: '', imageUrl: '' };

export default function Products() {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [showModal,  setShowModal]  = useState(false);
  const [editing,    setEditing]    = useState(null);
  const [form,       setForm]       = useState(EMPTY);
  const { showToast } = useToast();

  const load = () => {
    API.get('/products').then(r => setProducts(r.data)).catch(() => {});
    API.get('/categories').then(r => setCategories(r.data)).catch(() => {});
  };
  useEffect(load, []);

  const openAdd  = () => { setForm(EMPTY); setEditing(null); setShowModal(true); };
  const openEdit = (p) => {
    setForm({ name: p.name, categoryId: p.categoryId?._id || '', price: p.price, stock: p.stock, description: p.description, imageUrl: p.imageUrl });
    setEditing(p._id); setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) await API.put(`/products/${editing}`, form);
      else         await API.post('/products', form);
      showToast(editing ? 'Product updated' : 'Product added');
      setShowModal(false); load();
    } catch (err) { showToast(err.response?.data?.error || 'Error', 'error'); }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"?`)) return;
    try { await API.delete(`/products/${id}`); showToast('Product deleted'); load(); }
    catch { showToast('Delete failed', 'error'); }
  };

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-title">Products</div>
        <button className="btn-primary" onClick={openAdd}>+ Add Product</button>
      </div>

      <div className="data-table">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {products.map(p => {
                const pct = Math.min(100, Math.round(p.stock / 200 * 100));
                const col = p.stock < 10 ? 'var(--red)' : p.stock < 50 ? 'var(--amber)' : 'var(--green)';
                return (
                  <tr key={p._id}>
                    <td style={{ fontWeight: 500 }}>{p.name}</td>
                    <td style={{ color: 'var(--muted)' }}>{p.categoryId?.categoryName || '—'}</td>
                    <td style={{ fontWeight: 500 }}>{fmt(p.price)}</td>
                    <td>
                      <span style={{ fontSize: 12, color: col }}>{p.stock} units</span>
                      <div className="stock-bar"><div className="stock-fill" style={{ width: `${pct}%`, background: col }} /></div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => openEdit(p)}>Edit</button>
                        <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: 12, color: 'var(--red)', borderColor: 'var(--red)' }} onClick={() => handleDelete(p._id, p.name)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div className="card" style={{ width: 480, maxHeight: '90vh', overflowY: 'auto' }}>
            <h3 style={{ marginBottom: 20, fontWeight: 500 }}>{editing ? 'Edit Product' : 'Add Product'}</h3>
            <form onSubmit={handleSubmit}>
              {[['name','Name','text',true],['price','Price (₹)','number',true],['stock','Stock','number',true],['imageUrl','Image URL','text',false],['description','Description','text',false]].map(([k,l,t,req]) => (
                <div key={k} className="form-group">
                  <label>{l}</label>
                  <input type={t} required={req} value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} />
                </div>
              ))}
              <div className="form-group">
                <label>Category</label>
                <select required value={form.categoryId} onChange={e => setForm({...form, categoryId: e.target.value})}>
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c._id} value={c._id}>{c.categoryName}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>{editing ? 'Update' : 'Add'} Product</button>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
