"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { getProduct, type Product } from "@/data/products";
import { CartDrawer } from "@/components/cart/CartDrawer";
import {
  addToCart,
  clearCart,
  getCartSnapshot,
  getServerCartSnapshot,
  removeFromCart,
  setCartQty,
  subscribeCart,
} from "@/components/cart/cart-store";

export interface ResolvedCartLine {
  product: Product;
  qty: number;
}

interface CartContextValue {
  lines: ResolvedCartLine[];
  count: number;
  total: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart должен использоваться внутри CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribeCart, getCartSnapshot, getServerCartSnapshot);
  const [isOpen, setOpen] = useState(false);

  const lines = useMemo<ResolvedCartLine[]>(
    () =>
      raw.flatMap((line) => {
        const product = getProduct(line.slug);
        return product ? [{ product, qty: line.qty }] : [];
      }),
    [raw],
  );

  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const total = lines.reduce((sum, l) => sum + l.qty * l.product.price, 0);

  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);
  const add = useCallback((slug: string, qty = 1) => addToCart(slug, qty), []);

  const value = useMemo<CartContextValue>(
    () => ({ lines, count, total, isOpen, openCart, closeCart, add, setQty: setCartQty, remove: removeFromCart, clear: clearCart }),
    [lines, count, total, isOpen, openCart, closeCart, add],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}
