import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { useToast } from '../../context/ToastContext';

const fmt = n => '₹' + Number(n).toLocaleString('en-IN');
const STATUSES = ['processing','shipped','out_for_delivery','delivered','cancelled'];

export default function ManageOrders() {
  const [orders,  setOrders]  = useState([]);
  const [filter,  setFilter]  = useState('');
  const { showToast } = useToast();

  const load = () => {
    const params = filter ? { status: filter } : {};
    API.get('/orders', { params }).then(r => setOrders(r.data)).catch(() => {});
  };
  useEffect(load, [filter]);

  const updateStatus = async (id, status) => {
    try {
      const { data } = await API.put(`/orders/${id}/status`, { status });
      setOrders(prev => prev.map(o => o._id === id ? data : o));
      showToast('Order status updated');
    } catch { showToast('Update failed', 'error'); }
  };

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-title">Manage Orders</div>
        <select style={{ width: 'auto', padding: '8px 12px' }} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All Status</option>
          {STATUSES.map(s => <option key={s} value={s}>{s.replace('_',' ')}</option>)}
        </select>
      </div>

      <div className="data-table">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Amount</th><th>Status</th><th>Update</th></tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id}>
                  <td style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 500 }}>#{o._id.slice(-8).toUpperCase()}</td>
                  <td>{o.userId?.name || '—'}<div style={{ fontSize: 11, color: 'var(--hint)' }}>{o.userId?.email}</div></td>
                  <td style={{ fontSize: 12, color: 'var(--muted)', maxWidth: 150 }}>
                    {o.products.map(p => `${p.productId?.name || 'Item'} ×${p.quantity}`).join(', ')}
                  </td>
                  <td style={{ fontWeight: 500 }}>{fmt(o.totalPrice)}</td>
                  <td><span className={`badge badge-${o.orderStatus}`}>{o.orderStatus.replace('_',' ')}</span></td>
                  <td>
                    <select style={{ width: 'auto', fontSize: 12, padding: '4px 8px' }}
                      value={o.orderStatus}
                      onChange={e => updateStatus(o._id, e.target.value)}>
                      {STATUSES.map(s => <option key={s} value={s}>{s.replace('_',' ')}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
