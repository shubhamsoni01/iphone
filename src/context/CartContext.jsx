import { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTS } from '../data/products';

const CartContext = createContext(null);
const STORAGE_KEY = 'iphone_store_cart_v1';

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addToCart = (productId, storage, color, quantity = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const storageObj =
      product.storageOptions.find((s) => s.size === storage) || product.storageOptions[0];
    const selectedColor = color || product.colors[0].name;

    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) =>
          i.productId === productId &&
          i.storage === storageObj.size &&
          i.color === selectedColor
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: Math.min(10, updated[existingIdx].quantity + quantity),
        };
        return updated;
      }

      return [
        ...prev,
        {
          key: `${productId}__${storageObj.size}__${selectedColor}`,
          productId,
          name: product.name,
          image: product.images[0],
          storage: storageObj.size,
          color: selectedColor,
          unitPrice: storageObj.price,
          quantity: Math.min(10, Math.max(1, quantity)),
        },
      ];
    });
  };

  const updateQuantity = (key, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(10, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const updateVariant = (oldKey, newStorage, newColor) => {
    setItems((prev) => {
      const target = prev.find((i) => i.key === oldKey);
      if (!target) return prev;
      const product = PRODUCTS.find((p) => p.id === target.productId);
      if (!product) return prev;
      const storageObj =
        product.storageOptions.find((s) => s.size === newStorage) ||
        product.storageOptions[0];
      const nextColor = newColor || target.color;
      const nextKey = `${target.productId}__${storageObj.size}__${nextColor}`;

      if (nextKey === oldKey) return prev;

      const withoutOld = prev.filter((i) => i.key !== oldKey);
      const duplicate = withoutOld.find((i) => i.key === nextKey);

      if (duplicate) {
        return withoutOld.map((i) =>
          i.key === nextKey
            ? { ...i, quantity: Math.min(10, i.quantity + target.quantity) }
            : i
        );
      }

      return [
        ...withoutOld,
        {
          ...target,
          key: nextKey,
          storage: storageObj.size,
          color: nextColor,
          unitPrice: storageObj.price,
        },
      ];
    });
  };

  const removeFromCart = (key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setItems([]);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        updateQuantity,
        updateVariant,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
