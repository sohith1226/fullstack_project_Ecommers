import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { useToast } from '../../context/ToastContext';

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const { showToast } = useToast();

  useEffect(() => {
    API.get('/products').then(r => setProducts([...r.data].sort((a,b) => a.stock - b.stock))).catch(() => {});
  }, []);

  const reorder = async (p) => {
    try {
      await API.put(`/products/${p._id}`, { stock: p.stock + 50 });
      setProducts(prev => prev.map(x => x._id === p._id ? { ...x, stock: x.stock + 50 } : x));
      showToast(`Restocked ${p.name} (+50 units)`);
    } catch { showToast('Reorder failed', 'error'); }
  };

  const low  = products.filter(p => p.stock < 10).length;
  const ok   = products.filter(p => p.stock >= 50).length;
  const mid  = products.length - low - ok;

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-title">Inventory Monitor</div>
      </div>

      <div className="metrics-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total SKUs', value: products.length, cls: '' },
          { label: 'In Stock',   value: ok,              cls: 'green' },
          { label: 'Low Stock',  value: low,             cls: 'amber' },
          { label: 'Critical',   value: products.filter(p=>p.stock===0).length, cls: 'red' },
        ].map(m => (
          <div key={m.label} className="metric-card">
            <div className="metric-label">{m.label}</div>
            <div className={`metric-value ${m.cls}`}>{m.value}</div>
          </div>
        ))}
      </div>

      <div className="data-table">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock Level</th><th>Action</th></tr>
            </thead>
            <tbody>
              {products.map(p => {
                const pct = Math.min(100, Math.round(p.stock / 200 * 100));
                const col = p.stock === 0 ? 'var(--red)' : p.stock < 10 ? 'var(--red)' : p.stock < 50 ? 'var(--amber)' : 'var(--green)';
                return (
                  <tr key={p._id}>
                    <td style={{ fontWeight: 500 }}>{p.name}</td>
                    <td style={{ color: 'var(--muted)' }}>{p.categoryId?.categoryName || '—'}</td>
                    <td>₹{p.price.toLocaleString('en-IN')}</td>
                    <td style={{ minWidth: 160 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="stock-bar" style={{ flex: 1 }}>
                          <div className="stock-fill" style={{ width: `${pct}%`, background: col }} />
                        </div>
                        <span style={{ fontSize: 12, color: col, fontWeight: 500, minWidth: 50 }}>
                          {p.stock} units
                        </span>
                      </div>
                    </td>
                    <td>
                      {p.stock < 50 && (
                        <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => reorder(p)}>
                          Reorder +50
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
