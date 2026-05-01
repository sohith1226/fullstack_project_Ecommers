import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/admin',           label: 'Overview',  icon: '▦',  end: true },
  { to: '/admin/products',  label: 'Products',  icon: '📦' },
  { to: '/admin/orders',    label: 'Orders',    icon: '📋' },
  { to: '/admin/inventory', label: 'Inventory', icon: '📊' },
  { to: '/admin/categories',label: 'Categories',icon: '🗂️' },
  { to: '/admin/users',     label: 'Users',     icon: '👥' },
];

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-label">Dashboard</div>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} end={l.end}
            className={({ isActive }) => 'admin-nav-link' + (isActive ? ' active' : '')}>
            <span style={{ fontSize: 15 }}>{l.icon}</span> {l.label}
          </NavLink>
        ))}
      </aside>
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}
