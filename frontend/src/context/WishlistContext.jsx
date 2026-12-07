import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState({ products: [] });

  useEffect(() => {
    if (user) api.get('/wishlist').then(({ data }) => setWishlist(data)).catch(() => {});
    else setWishlist({ products: [] });
  }, [user]);

  const toggle = async (productId) => {
    const { data } = await api.post(`/wishlist/toggle/${productId}`);
    setWishlist(data.wishlist);
    return data.added;
  };

  const isWishlisted = (productId) =>
    wishlist.products?.some(p => (p._id || p) === productId);

  return (
    <WishlistContext.Provider value={{ wishlist, toggle, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
