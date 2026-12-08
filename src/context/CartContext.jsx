import { createContext, useContext, useEffect, useMemo, useState } from 'react';

// Cart lives in the browser (localStorage) until the backend exists.
const STORAGE_KEY = 'mountros-cart';
const CartContext = createContext(null);

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo(() => {
    // One cart line = one product in one size.
    const lineKey = (slug, ml) => `${slug}-${ml}`;

    const addItem = (product, size, quantity = 1) => {
      const key = lineKey(product.slug, size.ml);
      setItems((current) => {
        const existing = current.find((item) => item.key === key);
        if (existing) {
          return current.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        return [
          ...current,
          {
            key,
            slug: product.slug,
            name: product.name,
            bottle: product.bottle,
            ml: size.ml,
            price: size.price,
            quantity,
          },
        ];
      });
      setIsOpen(true);
    };

    const updateQuantity = (key, quantity) =>
      setItems((current) =>
        quantity < 1
          ? current.filter((item) => item.key !== key)
          : current.map((item) => (item.key === key ? { ...item, quantity } : item)),
      );

    const removeItem = (key) => setItems((current) => current.filter((item) => item.key !== key));

    return {
      items,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      updateQuantity,
      removeItem,
    };
  }, [items, isOpen]);

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside <CartProvider>');
  return context;
}
