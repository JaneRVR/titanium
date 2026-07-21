import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

const CartCtx = createContext(null);
export const useCart = () => useContext(CartCtx);
export const ARS_RATE = 1200;

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [currency, setCurrency] = useState('USD');
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((item) => {
    setItems(prev => {
      const found = prev.find(p => p.id === item.id);
      if (found) return prev.map(p => p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p);
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((id) => setItems(prev => prev.filter(p => p.id !== id)), []);
  const updateQty = useCallback((id, qty) => setItems(prev => prev.map(p => p.id === id ? { ...p, quantity: Math.max(1, qty) } : p)), []);
  const clear = useCallback(() => setItems([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const count = items.reduce((s, i) => s + i.quantity, 0);
  const totalUSD = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const total = currency === 'ARS' ? totalUSD * ARS_RATE : totalUSD;

  const value = useMemo(() => ({ items, currency, setCurrency, isOpen, openCart, closeCart, addItem, removeItem, updateQty, clear, count, totalUSD, total }), [items, currency, isOpen, count, totalUSD, total]);
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}