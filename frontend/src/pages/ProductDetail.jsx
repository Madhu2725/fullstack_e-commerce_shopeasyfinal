import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { toggle, isWishlisted } = useWishlist();
  const { toast } = useToast();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(({ data }) => setProduct(data))
      .catch(() => navigate('/products'));
  }, [id]);

  if (!product) return <div className="page"><div className="loading">Loading...</div></div>;

  const handleAdd = async () => {
    if (!user) return navigate('/login');
    await addToCart(product._id, qty);
    toast(`${product.name} added to cart!`);
  };

  const handleWishlist = async () => {
    if (!user) return navigate('/login');
    const added = await toggle(product._id);
    toast(added ? '❤️ Added to wishlist' : 'Removed from wishlist', added ? 'success' : 'info');
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setSubmitting(true);
    try {
      await api.post(`/products/${id}/reviews`, { ...review, name: user.name });
      toast('Review submitted!');
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
      setReview({ rating: 5, comment: '' });
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to submit review', 'error');
    } finally { setSubmitting(false); }
  };

  const wishlisted = isWishlisted(product._id);

  return (
    <div className="page">
      <button onClick={() => navigate(-1)} className="btn-outline back-btn">← Back</button>
      <div className="detail-layout">
        <div className="detail-img-wrap">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          {product.rating > 0 && (
            <div className="rating lg">
              {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
              <span>{product.rating.toFixed(1)} ({product.numReviews} reviews)</span>
            </div>
          )}
          <p className="detail-desc">{product.description}</p>
          <div className="detail-price">${product.price.toFixed(2)}</div>
          <div className="stock-info">
            {product.stock > 0 ? <span className="in-stock">✓ In Stock ({product.stock})</span> : <span className="no-stock">✗ Out of Stock</span>}
          </div>
          <div className="detail-actions">
            <div className="qty-row">
              <label>Qty:</label>
              <div className="qty-controls">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
            </div>
            <button onClick={handleAdd} className="btn-primary btn-lg" disabled={product.stock === 0}>
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button onClick={handleWishlist} className={`btn-outline ${wishlisted ? 'wishlisted' : ''}`}>
              {wishlisted ? '❤️ Wishlisted' : '🤍 Wishlist'}
            </button>
          </div>
        </div>
      </div>

      <div className="reviews-section">
        <h2>Reviews ({product.numReviews})</h2>
        {product.reviews?.length === 0 && <p className="empty">No reviews yet. Be the first!</p>}
        <div className="reviews-list">
          {product.reviews?.map((r, i) => (
            <div key={i} className="review-card">
              <div className="review-header">
                <strong>{r.name}</strong>
                <span className="review-rating">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                <span className="review-date">{new Date(r.createdAt).toLocaleDateString()}</span>
              </div>
              <p>{r.comment}</p>
            </div>
          ))}
        </div>

        {user && (
          <form onSubmit={handleReview} className="review-form">
            <h3>Write a Review</h3>
            <div className="rating-select">
              <label>Rating:</label>
              <select value={review.rating} onChange={e => setReview({ ...review, rating: Number(e.target.value) })}>
                {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} ★</option>)}
              </select>
            </div>
            <textarea
              placeholder="Share your experience..."
              value={review.comment}
              onChange={e => setReview({ ...review, comment: e.target.value })}
              rows={3}
            />
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
