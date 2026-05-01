import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const { user } = useAuth();

  // If already logged in, skip the landing page and go straight to the store
  if (user) {
    return <Navigate to="/shop" replace />;
  }

  return (
    <div className="landing-page">
      <div className="landing-hero">
        <h1 className="landing-title">Welcome to ShopEZ</h1>
        <p className="landing-subtitle">The centralized platform bridging consumers and inventory.</p>
        
        <div className="landing-options">
          <div className="landing-card">
            <h2>🛍️ Customer Portal</h2>
            <p>Browse our extensive catalog, manage your cart, and track your recent orders securely.</p>
            <Link to="/login?role=customer" className="btn-primary" style={{ marginTop: 'auto' }}>
              Login as Customer
            </Link>
          </div>

          <div className="landing-card">
            <h2>⚙️ Administrator Portal</h2>
            <p>Manage inventory, add new products, track overall sales, and fulfill active orders.</p>
            <Link to="/login?role=admin" className="btn-secondary" style={{ marginTop: 'auto' }}>
              Login as Admin
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
