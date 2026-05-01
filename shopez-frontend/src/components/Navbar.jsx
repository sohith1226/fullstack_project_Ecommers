import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount }    = useCart();
  const navigate         = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  const initials = user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'U';

  return (
    <nav className="navbar">
      <div className="container">
        <Link to={user ? "/shop" : "/"} className="nav-logo">ShopEZ</Link>
        {user && (
          <div className="nav-links">
            <NavLink to="/shop"       className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} end>Store</NavLink>
            <NavLink to="/orders" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>My Orders</NavLink>
            {user?.role === 'admin' && (
              <NavLink to="/admin" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Admin Panel</NavLink>
            )}
          </div>
        )}
        <div className="nav-actions">
          {user && (
            <Link to="/cart" className="cart-btn">
              🛒 Cart <span className="cart-count">{itemCount}</span>
            </Link>
          )}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Link to="/profile" className="user-avatar" title={user.name}>{initials}</Link>
              <button onClick={handleLogout} className="btn-secondary" style={{ padding: '5px 12px', fontSize: 12 }}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-secondary" style={{ textDecoration: 'none', padding: '6px 14px' }}>Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
