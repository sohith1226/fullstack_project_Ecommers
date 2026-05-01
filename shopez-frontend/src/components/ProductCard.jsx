import { useCart }  from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const CAT_BG = {
  Electronics: '#EEF4FC', Fashion: '#F5EEF8',
  Home: '#F0F7EE', Accessories: '#FEF6E8',
};
const CAT_EMOJI = {
  Electronics: '⚡', Fashion: '👗', Home: '🏠', Accessories: '🎒',
};

export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  const { showToast } = useToast();

  const catName = product.categoryId?.categoryName || 'General';
  const bg      = CAT_BG[catName] || '#F5F4F1';
  const emoji   = CAT_EMOJI[catName] || '📦';

  const handleAdd = (e) => {
    e.stopPropagation();
    dispatch({ type: 'ADD', product });
    showToast(`${product.name} added to cart`);
  };

  const badge = product.stock < 10 ? 'low' : product.isNew ? 'new' : null;

  return (
    <div className="product-card">
      <div className="product-img" style={{ background: bg }}>
        {product.imageUrl
          ? <img src={product.imageUrl} alt={product.name} style={{ width: '80%', height: '80%', objectFit: 'contain' }} />
          : <span style={{ fontSize: 44 }}>{emoji}</span>
        }
        {badge && (
          <span className={`product-badge badge-${badge}`}>
            {badge === 'low' ? 'LOW STOCK' : 'NEW'}
          </span>
        )}
      </div>
      <div className="product-info">
        <div className="product-cat">{catName}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-footer">
          <div className="product-price">
            ₹{product.price.toLocaleString('en-IN')}
          </div>
          <button className="add-btn" onClick={handleAdd} disabled={product.stock === 0}
            title={product.stock === 0 ? 'Out of stock' : 'Add to cart'}>
            {product.stock === 0 ? '×' : '+'}
          </button>
        </div>
      </div>
    </div>
  );
}
