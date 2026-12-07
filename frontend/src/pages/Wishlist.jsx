import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const { wishlist, toggle } = useWishlist();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = async (product) => {
    await addToCart(product._id);
    toast(`${product.name} added to cart!`);
  };

  const handleRemove = async (productId) => {
    await toggle(productId);
    toast('Removed from wishlist', 'info');
  };

  const products = wishlist.products || [];

  return (
    <div className="page">
      <h2>My Wishlist ({products.length})</h2>
      {products.length === 0 ? (
        <div className="empty">No items in wishlist. <Link to="/products">Browse products</Link></div>
      ) : (
        <div className="product-grid">
          {products.map(p => p._id && (
            <div key={p._id} className="product-card">
              <Link to={`/products/${p._id}`}>
                <img src={p.image} alt={p.name} />
              </Link>
              <div className="product-info">
                <span className="product-category">{p.category}</span>
                <Link to={`/products/${p._id}`}><h3>{p.name}</h3></Link>
                <div className="product-footer">
                  <span className="price">${p.price?.toFixed(2)}</span>
                  <div className="card-actions">
                    <button onClick={() => handleRemove(p._id)} className="btn-danger" title="Remove">✕</button>
                    <button onClick={() => handleAddToCart(p)} className="btn-primary">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
