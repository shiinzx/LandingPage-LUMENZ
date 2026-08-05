import { useState } from 'react';

const INITIAL_CART = [
  { id: 1, name: 'Sweet Heart Bracelet', desc: 'Pink beads + heart charm', price: 25000, qty: 2, icon: '💖' },
  { id: 2, name: 'Pearl Ribbon Ring', desc: 'White pearl + ribbon', price: 35000, qty: 1, icon: '🎀' },
  { id: 3, name: 'Daisy Necklace', desc: 'Pink daisy charm', price: 12000, qty: 1, icon: '🌸' },
];

export function useCart() {
  const [items, setItems] = useState(INITIAL_CART);

  const updateQty = (id, delta) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = 15000;
  const discount = 10000;
  const total = subtotal + shipping - discount;

  return { items, updateQty, subtotal, shipping, discount, total };
}