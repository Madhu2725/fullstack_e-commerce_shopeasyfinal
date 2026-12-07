import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">🛒 ShopEase</Link>
      <div className="nav-links">
        <Link to="/products">Products</Link>
        {user ? (
          <>
            <Link to="/wishlist">🤍 Wishlist</Link>
            <Link to="/cart" className="cart-link">
              🛒 Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </Link>
            <Link to="/orders">Orders</Link>
            <Link to="/profile">Profile</Link>
            {user.role === 'admin' && <Link to="/admin" className="admin-link">⚙️ Admin</Link>}
            <button onClick={handleLogout} className="btn-outline">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-primary">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
