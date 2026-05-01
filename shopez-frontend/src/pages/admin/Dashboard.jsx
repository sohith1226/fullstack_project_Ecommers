import { useEffect, useState } from 'react';
import API from '../../api/axios';

const fmt = n => '₹' + Number(n).toLocaleString('en-IN');

export default function Dashboard() {
  const [orders,   setOrders]   = useState([]);
  const [products, setProducts] = useState([]);
  const [users,    setUsers]    = useState([]);

  useEffect(() => {
    API.get('/orders').then(r => setOrders(r.data)).catch(() => {});
    API.get('/products').then(r => setProducts(r.data)).catch(() => {});
    API.get('/auth/users').then(r => setUsers(r.data)).catch(() => {});
  }, []);

  const revenue   = orders.filter(o => o.orderStatus !== 'cancelled').reduce((s, o) => s + o.totalPrice, 0);
  const lowStock  = products.filter(p => p.stock < 10).length;
  const todayOrds = orders.filter(o => new Date(o.createdAt).toDateString() === new Date().toDateString()).length;

  const metrics = [
    { label: 'Total Revenue',  value: fmt(revenue),        cls: 'green', delta: '↑ This month' },
    { label: 'Total Orders',   value: orders.length,        cls: '',      delta: `${todayOrds} today` },
    { label: 'Total Users',    value: users.length,         cls: '',      delta: 'Active accounts' },
    { label: 'Low Stock',      value: lowStock,             cls: 'amber', delta: 'Need reorder' },
  ];

  return (
    <>
      <div className="admin-page-header">
        <div className="admin-page-title">Dashboard Overview</div>
        <span style={{ fontSize: 12, color: 'var(--hint)' }}>{new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
      </div>

      <div className="metrics-grid">
        {metrics.map(m => (
          <div key={m.label} className="metric-card">
            <div className="metric-label">{m.label}</div>
            <div className={`metric-value ${m.cls}`}>{m.value}</div>
            {m.delta && <div className="metric-delta">{m.delta}</div>}
          </div>
        ))}
      </div>

      <div style={{ fontWeight: 500, marginBottom: 12 }}>Recent Orders</div>
      <div className="data-table">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {orders.slice(0, 8).map(o => (
                <tr key={o._id}>
                  <td style={{ fontWeight: 500, fontFamily: 'monospace', fontSize: 12 }}>#{o._id.slice(-8).toUpperCase()}</td>
                  <td>{o.userId?.name || '—'}</td>
                  <td style={{ fontWeight: 500 }}>{fmt(o.totalPrice)}</td>
                  <td><span className={`badge badge-${o.orderStatus}`}>{o.orderStatus}</span></td>
                  <td style={{ color: 'var(--hint)', fontSize: 12 }}>{new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
