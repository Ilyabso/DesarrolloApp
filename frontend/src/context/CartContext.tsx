import React, { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../types/models";

type Item = { product: Product; quantity: number };
type CartCtx = {
  items: Item[];
  add: (p: Product, qty?: number) => void;
  remove: (id: number) => void;
  setQty: (id: number, qty: number) => void;
  total: number;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);

  const add = (product: Product, qty = 1) => {
    setItems(prev => {
      const idx = prev.findIndex(x => x.product.id === product.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + qty };
        return copy;
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const remove = (id: number) => setItems(prev => prev.filter(x => x.product.id !== id));
  const setQty = (id: number, qty: number) =>
    setItems(prev => prev.map(x => x.product.id === id ? { ...x, quantity: qty } : x));
  const total = useMemo(() => items.reduce((s, it) => s + it.product.price * it.quantity, 0), [items]);
  const clear = () => setItems([]);

  return <Ctx.Provider value={{ items, add, remove, setQty, total, clear }}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}
