"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ShopContext = createContext(null);

const FALLBACK_SHOP = {
  cart: [],
  wishlist: [],
  ready: false,
  addToCart: () => {},
  setQty: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  toggleWishlist: () => {},
  inWishlist: () => false,
};

export function useShop() {
  return useContext(ShopContext) || FALLBACK_SHOP;
}

function readStorage(key) {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCart(readStorage("exclusive_cart"));
      setWishlist(readStorage("exclusive_wishlist"));
      setReady(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("exclusive_cart", JSON.stringify(cart));
    } catch {}
  }, [cart, ready]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("exclusive_wishlist", JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, ready]);

  const addToCart = (p, qty = 1) => {
    if (!p) return;
    const safeQty = Math.max(1, Number(qty) || 1);
    setCart((c) => {
      const found = c.find((i) => i.name === p.name);
      if (found) {
        return c.map((i) =>
          i.name === p.name ? { ...i, qty: i.qty + safeQty } : i
        );
      }
      return [
        ...c,
        { name: p.name, price: p.price, image: p.image, qty: safeQty },
      ];
    });
  };

  const setQty = (name, qty) =>
    setCart((c) =>
      c.map((i) =>
        i.name === name ? { ...i, qty: Math.max(1, Number(qty) || 1) } : i
      )
    );

  const removeFromCart = (name) =>
    setCart((c) => c.filter((i) => i.name !== name));

  const clearCart = () => setCart([]);

  const toggleWishlist = (p) => {
    if (!p) return;
    setWishlist((w) =>
      w.some((i) => i.name === p.name)
        ? w.filter((i) => i.name !== p.name)
        : [
            ...w,
            {
              name: p.name,
              price: p.price,
              oldPrice: p.oldPrice,
              image: p.image,
            },
          ]
    );
  };

  const inWishlist = (name) => wishlist.some((i) => i.name === name);

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        ready,
        addToCart,
        setQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        inWishlist,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export default ShopContext;