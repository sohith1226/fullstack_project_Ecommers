import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider }  from './context/AuthContext';
import { CartProvider }  from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';

import Home       from './pages/Home';
import Landing    from './pages/Landing';
import Login      from './pages/Login';
import Register   from './pages/Register';
import Cart       from './pages/Cart';
import Orders     from './pages/Orders';
import Profile    from './pages/Profile';

import AdminLayout   from './pages/admin/AdminLayout';
import Dashboard     from './pages/admin/Dashboard';
import Products      from './pages/admin/Products';
import ManageOrders  from './pages/admin/ManageOrders';
import Inventory     from './pages/admin/Inventory';
import Categories    from './pages/admin/Categories';
import Users         from './pages/admin/Users';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              {/* Auth routes (no Navbar) */}
              <Route path="/login"    element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Main app routes */}
              <Route path="/*" element={
                <>
                  <Navbar />
                  <Routes>
                    <Route path="/"       element={<Landing />} />
                    <Route path="/shop"   element={<ProtectedRoute><Home /></ProtectedRoute>} />
                    <Route path="/cart"   element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                    <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

                    {/* Admin routes */}
                    <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
                      <Route index        element={<Dashboard />} />
                      <Route path="products"   element={<Products />} />
                      <Route path="orders"     element={<ManageOrders />} />
                      <Route path="inventory"  element={<Inventory />} />
                      <Route path="categories" element={<Categories />} />
                      <Route path="users"      element={<Users />} />
                    </Route>
                  </Routes>
                </>
              } />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </CartProvider>
    </AuthProvider>
  );
}
