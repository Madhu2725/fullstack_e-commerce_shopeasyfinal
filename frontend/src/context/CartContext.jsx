import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });

  useEffect(() => {
    if (user) fetchCart();
    else setCart({ items: [] });
  }, [user]);

  const fetchCart = async () => {
    try {
      const { data } = await api.get('/cart');
      setCart(data);
    } catch {}
  };

  const isValidId = (id) => /^[a-f\d]{24}$/i.test(id);

  const addToCart = async (productId, quantity = 1) => {
    if (!isValidId(productId)) return;
    const { data } = await api.post('/cart/add', { productId, quantity });
    setCart(data);
  };

  const updateItem = async (productId, quantity) => {
    if (!isValidId(productId)) return;
    const { data } = await api.put(`/cart/update/${productId}`, { quantity });
    setCart(data);
  };

  const removeItem = async (productId) => {
    if (!isValidId(productId)) return;
    const { data } = await api.delete(`/cart/remove/${productId}`);
    setCart(data);
  };

  const clearCart = async () => {
    await api.delete('/cart/clear');
    setCart({ items: [] });
  };

  const cartCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.items.reduce((sum, i) => sum + (i.product?.price || 0) * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateItem, removeItem, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
