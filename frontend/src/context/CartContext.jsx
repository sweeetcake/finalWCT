import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

const STORAGE_KEY = 'cakes_cart';

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const totalQuantity = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity * parseFloat(item.price), 0),
    [cart]
  );

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const showToast = (message) => {
    setToastMessage(message);
    setToastVisible(true);
    window.clearTimeout(window.__cartToastTimeout);
    window.__cartToastTimeout = window.setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  };

  const addToCart = ({ id, name, price, img, details }) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === id && item.details === details);
      if (existingIndex !== -1) {
        const nextCart = [...prevCart];
        nextCart[existingIndex] = {
          ...nextCart[existingIndex],
          quantity: nextCart[existingIndex].quantity + 1,
        };
        return nextCart;
      }
      return [...prevCart, { id, name, price: parseFloat(price), img, details, quantity: 1 }];
    });
    showToast(`Added ${name} to your bag!`);
    openCart();
  };

  const removeItem = (index) => {
    setCart((prevCart) => prevCart.filter((_, idx) => idx !== index));
  };

  const updateQuantity = (index, nextQty) => {
    setCart((prevCart) => {
      if (nextQty <= 0) {
        return prevCart.filter((_, idx) => idx !== index);
      }
      return prevCart.map((item, idx) =>
        idx === index ? { ...item, quantity: nextQty } : item
      );
    });
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        totalQuantity,
        subtotal,
        toastMessage,
        toastVisible,
        openCart,
        closeCart,
        addToCart,
        removeItem,
        updateQuantity,
        clearCart,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
