import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useNavigate, Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { toggle, isWishlisted } = useWishlist();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleAdd = async () => {
    if (!user) return navigate('/login');
    await addToCart(product._id);
    toast(`${product.name} added to cart!`);
  };

  const handleWishlist = async () => {
    if (!user) return navigate('/login');
    const added = await toggle(product._id);
    toast(added ? '❤️ Added to wishlist' : 'Removed from wishlist', added ? 'success' : 'info');
  };

  const wishlisted = isWishlisted(product._id);

  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="product-img-link">
        <img src={product.image} alt={product.name} />
        {product.stock === 0 && <span className="out-of-stock-badge">Out of Stock</span>}
      </Link>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product._id}`}><h3>{product.name}</h3></Link>
        <p>{product.description}</p>
        {product.rating > 0 && (
          <div className="rating">
            {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
            <span>({product.numReviews})</span>
          </div>
        )}
        <div className="product-footer">
          <span className="price">${product.price.toFixed(2)}</span>
          <div className="card-actions">
            <button onClick={handleWishlist} className={`btn-wish ${wishlisted ? 'wishlisted' : ''}`} title="Wishlist">
              {wishlisted ? '❤️' : '🤍'}
            </button>
            <button onClick={handleAdd} className="btn-primary" disabled={product.stock === 0}>
              {product.stock === 0 ? 'Sold Out' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
