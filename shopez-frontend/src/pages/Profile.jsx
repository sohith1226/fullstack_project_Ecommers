import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div className="container">
      <div className="section" style={{ maxWidth: 800, margin: '0 auto' }}>
        <div className="card" style={{ padding: 40, textAlign: 'center' }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%', background: 'var(--green-lt)',
            color: 'var(--green-dk)', fontSize: 32, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px'
          }}>
            {initials}
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 600, marginBottom: 4 }}>{user.name}</h2>
          <p style={{ color: 'var(--hint)', marginBottom: 32 }}>{user.email}</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, marginBottom: 40 }}>
            <div className="card" style={{ background: 'var(--bg)', padding: 20 }}>
              <div style={{ fontSize: 13, color: 'var(--hint)', marginBottom: 8 }}>Account Type</div>
              <div style={{ fontWeight: 600, textTransform: 'capitalize' }}>{user.role}</div>
            </div>
            <div className="card" style={{ background: 'var(--bg)', padding: 20 }}>
              <div style={{ fontSize: 13, color: 'var(--hint)', marginBottom: 8 }}>Cart Items</div>
              <div style={{ fontWeight: 600 }}>{cart.reduce((s, i) => s + i.qty, 0)} items</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="btn-primary" onClick={() => navigate('/orders')}>View My Orders</button>
            <button className="btn-secondary" onClick={handleLogout} style={{ color: 'var(--red)', borderColor: 'var(--red)' }}>Sign Out</button>
          </div>
        </div>
      </div>
    </div>
  );
}
