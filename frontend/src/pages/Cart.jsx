import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Cart() {
  const { cart, updateItem, removeItem, clearCart, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (cart.items.length === 0) return;
    try {
      const items = cart.items.map(i => ({
        product: i.product._id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
      }));
      await api.post('/orders', { items, total: cartTotal });
      await clearCart();
      navigate('/orders');
    } catch (err) {
      alert('Checkout failed: ' + (err.response?.data?.message || err.message));
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="page">
        <h2>Your Cart</h2>
        <div className="empty">Your cart is empty. <Link to="/products">Shop now</Link></div>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Your Cart</h2>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.items.map(item => (
            <div key={item.product._id} className="cart-item">
              <img src={item.product.image} alt={item.product.name} />
              <div className="cart-item-info">
                <h4>{item.product.name}</h4>
                <span>${item.product.price.toFixed(2)}</span>
              </div>
              <div className="qty-controls">
                <button onClick={() => updateItem(item.product._id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateItem(item.product._id, item.quantity + 1)}>+</button>
              </div>
              <span className="item-total">${(item.product.price * item.quantity).toFixed(2)}</span>
              <button onClick={() => removeItem(item.product._id)} className="btn-danger">✕</button>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>Free</span></div>
          <div className="summary-row total"><span>Total</span><span>${cartTotal.toFixed(2)}</span></div>
          <button onClick={handleCheckout} className="btn-primary btn-full">Place Order</button>
          <button onClick={clearCart} className="btn-outline btn-full" style={{marginTop:'8px'}}>Clear Cart</button>
        </div>
      </div>
    </div>
  );
}
