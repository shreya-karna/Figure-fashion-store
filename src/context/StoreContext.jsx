import { createContext, useContext, useEffect, useMemo, useState } from "react";

const StoreContext = createContext(null);

function readStored(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function writeStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable in private browsing or restricted environments.
  }
}

function getCartKey(product) {
  return `${product.id}-${product.size || "M"}`;
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStored("figure-cart"));
  const [saved, setSaved] = useState(() => readStored("figure-saved"));

  useEffect(() => writeStored("figure-cart", cart), [cart]);
  useEffect(() => writeStored("figure-saved", saved), [saved]);

  // The storage event fires in other tabs, keeping the bag and wishlist in sync.
  useEffect(() => {
    function syncStore(event) {
      if (event.key === "figure-cart") {
        setCart(readStored("figure-cart"));
      } else if (event.key === "figure-saved") {
        setSaved(readStored("figure-saved"));
      } else if (event.key === null) {
        setCart([]);
        setSaved([]);
      }
    }

    window.addEventListener("storage", syncStore);
    return () => window.removeEventListener("storage", syncStore);
  }, []);

  const addToCart = (product) => {
    if (!product || product.id == null) return;

    setCart((items) => {
      const cartKey = getCartKey(product);
      const existing = items.find((item) => item.cartKey === cartKey);

      return existing
        ? items.map((item) => item.cartKey === cartKey
          ? { ...item, qty: (Number(item.qty) || 0) + 1 }
          : item)
        : [...items, { ...product, cartKey, qty: 1 }];
    });
  };

  const removeFromCart = (key) => {
    setCart((items) => items.filter((item) => (item.cartKey || String(item.id)) !== key));
  };

  const updateQty = (key, quantity) => {
    const nextQuantity = Math.max(1, Math.floor(Number(quantity) || 1));
    setCart((items) => items.map((item) =>
      (item.cartKey || String(item.id)) === key
        ? { ...item, qty: nextQuantity }
        : item
    ));
  };

  const toggleSaved = (id) => {
    setSaved((items) => items.includes(id)
      ? items.filter((item) => item !== id)
      : [...items, id]);
  };

  const value = useMemo(() => ({
    cart,
    saved,
    addToCart,
    removeFromCart,
    updateQty,
    toggleSaved,
    cartCount: cart.reduce((total, item) => total + (Number(item.qty) || 0), 0),
    subtotal: cart.reduce((total, item) => total + (Number(item.price) || 0) * (Number(item.qty) || 0), 0)
  }), [cart, saved]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
