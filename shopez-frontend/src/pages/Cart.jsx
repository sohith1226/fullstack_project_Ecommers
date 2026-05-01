import { useState } from 'react';
import { useCart }  from '../context/CartContext';
import { useAuth }  from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const fmt = n => '₹' + n.toLocaleString('en-IN');

export default function Cart() {
  const { cart, dispatch, total } = useCart();
  const { user }     = useAuth();
  const { showToast } = useToast();
  const navigate     = useNavigate();

  const [showPayment, setShowPayment] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '' });

  const delivery  = total > 2000 ? 0 : 99;
  const grandTotal = total + delivery;

  const placeOrder = async (e) => {
    if (e) e.preventDefault();
    if (!user) { navigate('/login'); return; }
    
    setIsProcessing(true);
    
    // Simulate network delay for dummy payment
    setTimeout(async () => {
      try {
        const products = cart.map(i => ({ productId: i._id, quantity: i.qty, price: i.price }));
        await API.post('/orders', { products, totalPrice: grandTotal });
        dispatch({ type: 'CLEAR' });
        showToast('Order placed successfully! 🎉');
        navigate('/orders');
      } catch (err) {
        showToast(err.response?.data?.message || 'Failed to place order', 'error');
        setIsProcessing(false);
      }
    }, 1500);
  };

  if (cart.length === 0) return (
    <div className="container" style={{ textAlign: 'center', padding: '80px 24px' }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>🛒</div>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 8 }}>Your cart is empty</h2>
      <p style={{ color: 'var(--muted)', marginBottom: 24 }}>Browse our store and add items to get started.</p>
      <button className="btn-primary" onClick={() => navigate('/shop')}>Browse Store</button>
    </div>
  );

  return (
    <div className="container">
      <div className="section">
        <h2 style={{ fontSize: 22, fontWeight: 500, marginBottom: 24 }}>
          Shopping Cart <span style={{ fontSize: 14, color: 'var(--hint)', fontWeight: 400 }}>({cart.reduce((s,i)=>s+i.qty,0)} items)</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }}>
          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {cart.map(item => (
              <div key={item._id} className="cart-item">
                <div className="cart-item-icon">
                  {item.imageUrl
                    ? <img src={item.imageUrl} alt={item.name} style={{ width: '100%', objectFit: 'contain' }} />
                    : '📦'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 2 }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--hint)' }}>{fmt(item.price)} each</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button className="qty-btn" onClick={() => dispatch({ type: 'UPDATE_QTY', id: item._id, qty: item.qty - 1 })}>−</button>
                  <span style={{ fontWeight: 500, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                  <button className="qty-btn" onClick={() => dispatch({ type: 'UPDATE_QTY', id: item._id, qty: item.qty + 1 })}>+</button>
                </div>
                <div style={{ fontWeight: 600, fontSize: 15, marginLeft: 8, minWidth: 72, textAlign: 'right' }}>
                  {fmt(item.price * item.qty)}
                </div>
                <button onClick={() => dispatch({ type: 'REMOVE', id: item._id })}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--hint)', fontSize: 18, padding: '0 4px', marginLeft: 4 }}>×</button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="card">
            <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 16 }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>
              <span>Subtotal</span><span>{fmt(total)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>
              <span>Delivery</span>
              <span style={{ color: delivery === 0 ? 'var(--green)' : 'var(--text)' }}>{delivery === 0 ? 'Free' : fmt(delivery)}</span>
            </div>
            {delivery === 0 && <div style={{ fontSize: 11, color: 'var(--green)', marginBottom: 8 }}>✓ Free delivery on orders above ₹2,000</div>}
            <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '12px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: 16, marginBottom: 16 }}>
              <span>Total</span><span>{fmt(grandTotal)}</span>
            </div>
            
            {!showPayment ? (
              <button className="btn-primary" style={{ width: '100%' }} onClick={() => setShowPayment(true)}>
                Proceed to Checkout →
              </button>
            ) : (
              <form onSubmit={placeOrder} style={{ marginTop: 16, padding: 16, background: 'var(--bg)', borderRadius: 8, border: '1px solid var(--border)' }}>
                <h4 style={{ fontSize: 13, marginBottom: 12 }}>Payment Details (Simulation)</h4>
                <div style={{ marginBottom: 10 }}>
                  <label style={{ fontSize: 11 }}>Card Number</label>
                  <input type="text" placeholder="1234 5678 9101 1121" required maxLength="19" 
                         value={cardData.number} onChange={e => setCardData({...cardData, number: e.target.value})} />
                </div>
                <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: 11 }}>Expiry</label>
                    <input type="text" placeholder="MM/YY" required maxLength="5"
                           value={cardData.expiry} onChange={e => setCardData({...cardData, expiry: e.target.value})} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: 11 }}>CVV</label>
                    <input type="password" placeholder="123" required maxLength="4"
                           value={cardData.cvv} onChange={e => setCardData({...cardData, cvv: e.target.value})} />
                  </div>
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={isProcessing}>
                  {isProcessing ? 'Processing Payment...' : `Pay ${fmt(grandTotal)}`}
                </button>
                <button type="button" className="btn-secondary" style={{ width: '100%', marginTop: 8 }} onClick={() => setShowPayment(false)} disabled={isProcessing}>
                  Cancel
                </button>
              </form>
            )}

            {!showPayment && (
              <button className="btn-secondary" style={{ width: '100%', marginTop: 10 }} onClick={() => navigate('/shop')}>
                Continue Shopping
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
