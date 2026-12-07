import { useState, useEffect } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['All', 'Electronics', 'Footwear', 'Accessories', 'Sports'];
const SORTS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Top Rated' },
];

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => { setPage(1); }, [debouncedSearch, category, sort]);

  useEffect(() => {
    fetchProducts();
  }, [debouncedSearch, category, sort, page]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = { sort, page, limit: 8 };
      if (debouncedSearch) params.search = debouncedSearch;
      if (category !== 'All') params.category = category;
      const { data } = await api.get('/products', { params });
      setProducts(Array.isArray(data) ? data : (Array.isArray(data?.products) ? data.products : []));
      setTotalPages(Array.isArray(data) ? 1 : (Number.isFinite(data?.pages) ? data.pages : 1));
      setError('');
    } catch (err) {
      console.error(err);
      setProducts([]);
      setTotalPages(1);
      setError(err.response?.data?.message || 'Unable to load products. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <div className="page">
      <h2>Products</h2>
      <div className="filters">
        <div className="filter-row">
          <input
            type="text" placeholder="Search products..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
          <select value={sort} onChange={e => setSort(e.target.value)} className="sort-select">
            {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div className="category-filters">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={category === c ? 'btn-primary' : 'btn-outline'}>{c}</button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading products...</div>
      ) : error ? (
        <div className="error-msg" role="alert">{error}</div>
      ) : products.length === 0 ? (
        <div className="empty">No products found</div>
      ) : (
        <>
          <div className="product-grid">
            {products.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
          {totalPages > 1 && (
            <div className="pagination">
              <button onClick={() => setPage(p => p - 1)} disabled={page === 1} className="btn-outline">← Prev</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button key={n} onClick={() => setPage(n)}
                  className={page === n ? 'btn-primary' : 'btn-outline'}>{n}</button>
              ))}
              <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages} className="btn-outline">Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
