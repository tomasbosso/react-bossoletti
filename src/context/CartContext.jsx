import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]); // { id, title, price, quantity }

  const addItem = (product, qty) => {
    setCartItems(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + qty } : i);
      } else {
        return [...prev, { id: product.id, title: product.title, price: product.price, quantity: qty }];
      }
    });
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  const clearCart = () => setCartItems([]);

  const getItemCount = () => cartItems.reduce((sum, it) => sum + it.quantity, 0);

  const getTotal = () => cartItems.reduce((sum, it) => sum + it.price * it.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addItem, removeItem, clearCart, getItemCount, getTotal }}>
      {children}
    </CartContext.Provider>
  );
};
