import { useEffect, useState } from 'react';
import API from '../api/axios';
import { useToast } from '../context/ToastContext';

const fmt = n => '₹' + n.toLocaleString('en-IN');
const STEPS = ['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
const STATUS_INDEX = { processing: 1, shipped: 2, out_for_delivery: 3, delivered: 4, cancelled: -1 };

export default function Orders() {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    API.get('/orders/my')
      .then(r => setOrders(r.data))
      .catch(() => showToast('Failed to load orders', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const cancelOrder = async (id) => {
    try {
      const { data } = await API.put(`/orders/${id}/cancel`);
      setOrders(prev => prev.map(o => o._id === id ? data : o));
      showToast('Order cancelled');
    } catch (err) {
      showToast(err.response?.data?.message || 'Cannot cancel order', 'error');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: 60, color: 'var(--hint)' }}>Loading orders...</div>;

  if (orders.length === 0) return (
    <div className="container" style={{ textAlign: 'center', padding: '80px 24px' }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>📋</div>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 8 }}>No orders yet</h2>
      <p style={{ color: 'var(--muted)' }}>Place your first order to see it here.</p>
    </div>
  );

  return (
    <div className="container">
      <div className="section">
        <h2 style={{ fontSize: 22, fontWeight: 500, marginBottom: 24 }}>My Orders</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {orders.map(order => {
            const stepIdx = STATUS_INDEX[order.orderStatus] ?? 0;
            const cancelled = order.orderStatus === 'cancelled';
            return (
              <div key={order._id} className="card">
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', letterSpacing: .5 }}>
                      #{order._id.slice(-8).toUpperCase()}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--hint)', marginTop: 2 }}>
                      {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </div>
                  </div>
                  <span className={`badge badge-${order.orderStatus}`}>
                    {order.orderStatus.replace('_', ' ')}
                  </span>
                </div>

                <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 10 }}>
                  {order.products.map(p => `${p.productId?.name || 'Product'} ×${p.quantity}`).join(', ')}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 600, fontSize: 15 }}>{fmt(order.totalPrice)}</span>
                  {order.orderStatus === 'processing' && (
                    <button className="btn-secondary" style={{ fontSize: 12, padding: '4px 12px', color: 'var(--red)', borderColor: 'var(--red)' }}
                      onClick={() => cancelOrder(order._id)}>
                      Cancel Order
                    </button>
                  )}
                </div>

                {!cancelled && (
                  <div className="progress-track" style={{ marginTop: 16 }}>
                    {STEPS.map((s, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? '1' : 'none' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 0 }}>
                          <div className={`prog-dot ${i < stepIdx ? 'done' : i === stepIdx ? 'current' : ''}`} />
                          <div className="prog-label" style={{ whiteSpace: 'nowrap' }}>{s}</div>
                        </div>
                        {i < STEPS.length - 1 && <div className={`prog-line ${i < stepIdx ? 'done' : ''}`} />}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
