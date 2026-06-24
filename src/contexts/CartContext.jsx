import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext();

// Helper untuk baca localStorage dengan aman
const loadCart = () => {
  try {
    const raw = localStorage.getItem('ziid-cart');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(loadCart);

  // Sync ke localStorage setiap kali cartItems berubah
  useEffect(() => {
    localStorage.setItem('ziid-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  /** Tambah produk ke keranjang. Jika sudah ada, tambah qty. */
  const addToCart = useCallback((product, qty = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, qty: Math.min(item.qty + qty, product.stok ?? 99) }
            : item
        );
      }
      return [...prev, { ...product, qty }];
    });
  }, []);

  /** Hapus satu item dari keranjang */
  const removeFromCart = useCallback((productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  }, []);

  /** Update qty langsung */
  const updateQty = useCallback((productId, qty) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item => item.id === productId ? { ...item, qty } : item)
    );
  }, [removeFromCart]);

  /** Kosongkan keranjang */
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  /** Cek apakah produk ada di cart */
  const isInCart = useCallback((productId) => {
    return cartItems.some(item => item.id === productId);
  }, [cartItems]);

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.harga || item.price || 0) * item.qty, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      isInCart,
      totalItems,
      totalPrice,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};
