import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const WishlistContext = createContext();

const loadWishlist = () => {
  try {
    const raw = localStorage.getItem('ziid-wishlist');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(loadWishlist);

  useEffect(() => {
    localStorage.setItem('ziid-wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  /** Toggle: tambah jika belum ada, hapus jika sudah ada */
  const toggleWishlist = useCallback((product) => {
    setWishlistItems(prev => {
      const exists = prev.some(item => item.id === product.id);
      return exists
        ? prev.filter(item => item.id !== product.id)
        : [...prev, product];
    });
  }, []);

  /** Tambah ke wishlist (tidak duplikat) */
  const addToWishlist = useCallback((product) => {
    setWishlistItems(prev => {
      if (prev.some(item => item.id === product.id)) return prev;
      return [...prev, product];
    });
  }, []);

  /** Hapus dari wishlist */
  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId));
  }, []);

  /** Kosongkan wishlist */
  const clearWishlist = useCallback(() => {
    setWishlistItems([]);
  }, []);

  /** Cek apakah produk ada di wishlist */
  const isWishlisted = useCallback((productId) => {
    return wishlistItems.some(item => item.id === productId);
  }, [wishlistItems]);

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      toggleWishlist,
      addToWishlist,
      removeFromWishlist,
      clearWishlist,
      isWishlisted,
      totalWishlist: wishlistItems.length,
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within a WishlistProvider');
  return ctx;
};
