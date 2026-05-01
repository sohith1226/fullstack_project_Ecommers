import { useEffect, useState } from 'react';
import API from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [activecat,  setActiveCat]  = useState('');
  const [search,     setSearch]     = useState('');
  const [loading,    setLoading]    = useState(true);

  useEffect(() => {
    API.get('/categories').then(r => setCategories(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (activecat) params.category = activecat;
    if (search)    params.search   = search;
    API.get('/products', { params })
      .then(r => setProducts(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [activecat, search]);

  return (
    <>
      {/* Hero */}
      <div className="hero">
        <div className="container">
          <div className="hero-eyebrow">Welcome to ShopEZ</div>
          <div className="hero-title">Shop Everything,<br />Delivered Fast.</div>
          <div className="hero-sub">Browse thousands of products across all categories.</div>
          <div className="hero-cats">
            <button className={'hero-cat' + (!activecat ? ' active' : '')} onClick={() => setActiveCat('')}>All</button>
            {categories.map(cat => (
              <button
                key={cat._id}
                className={'hero-cat' + (activecat === cat._id ? ' active' : '')}
                onClick={() => setActiveCat(activecat === cat._id ? '' : cat._id)}
              >
                {cat.categoryName}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search + Grid */}
      <div className="container">
        <div className="section">
          <div className="section-header">
            <span className="section-title">
              {activecat ? categories.find(c => c._id === activecat)?.categoryName : 'All Products'}
              <span style={{ fontSize: 13, color: 'var(--hint)', fontWeight: 400, marginLeft: 8 }}>
                ({products.length} items)
              </span>
            </span>
            <input
              style={{ width: 220 }}
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: 48, color: 'var(--hint)' }}>Loading products...</div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 48, color: 'var(--hint)' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
              <p>No products found.</p>
            </div>
          ) : (
            <div className="products-grid">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
