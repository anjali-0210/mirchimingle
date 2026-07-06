"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, ProductVariant } from "@/lib/types";

export interface CartAddon { id?: number; name: string; price: number; }
export interface CartLine {
  key: string;
  product: Product;
  variantId: number | null;
  variantName: string | null;
  addons: CartAddon[];
  quantity: number;
  unitPrice: number;
}
export interface Selection { variant?: ProductVariant | null; addons?: CartAddon[]; }

function lineKey(productId: number, variantId: number | null, addons: CartAddon[]) {
  const a = addons.map((x) => x.name).sort().join("+");
  return `${productId}:${variantId ?? 0}:${a}`;
}
function unitPriceOf(product: Product, variant?: ProductVariant | null, addons: CartAddon[] = []) {
  const base = product.effective_price ?? product.price;
  const v = variant ? Number(variant.price_modifier || 0) : 0;
  const ad = addons.reduce((n, x) => n + Number(x.price || 0), 0);
  return Math.round((base + v + ad) * 100) / 100;
}

interface CartState {
  branchId: number | null;
  items: Record<string, CartLine>;
  add: (branchId: number, product: Product, sel?: Selection) => void;
  inc: (key: string) => void;
  dec: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  count: () => number;
  subtotal: () => number;
  qtyOfProduct: (productId: number) => number;
  payload: () => {
    branch_id: number | null;
    items: { product_id: number; variant_id: number | null; quantity: number; addons: CartAddon[] }[];
  };
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      branchId: null,
      items: {},
      add: (branchId, product, sel = {}) =>
        set((s) => {
          const items = s.branchId && s.branchId !== branchId ? {} : { ...s.items };
          const variant = sel.variant ?? null;
          const addons = sel.addons ?? [];
          const key = lineKey(product.id, variant?.id ?? null, addons);
          const existing = items[key];
          items[key] = existing
            ? { ...existing, quantity: existing.quantity + 1 }
            : {
                key, product, variantId: variant?.id ?? null,
                variantName: variant?.name ?? null, addons,
                quantity: 1, unitPrice: unitPriceOf(product, variant, addons),
              };
          return { branchId, items };
        }),
      inc: (key) =>
        set((s) => {
          const items = { ...s.items };
          if (items[key]) items[key] = { ...items[key], quantity: items[key].quantity + 1 };
          return { items };
        }),
      dec: (key) =>
        set((s) => {
          const items = { ...s.items };
          if (!items[key]) return { items };
          if (items[key].quantity > 1) items[key] = { ...items[key], quantity: items[key].quantity - 1 };
          else delete items[key];
          return { items };
        }),
      setQty: (key, qty) =>
        set((s) => {
          const items = { ...s.items };
          if (qty <= 0) delete items[key];
          else if (items[key]) items[key] = { ...items[key], quantity: qty };
          return { items };
        }),
      clear: () => set({ items: {}, branchId: null }),
      count: () => Object.values(get().items).reduce((n, i) => n + i.quantity, 0),
      subtotal: () => Object.values(get().items).reduce((n, i) => n + i.unitPrice * i.quantity, 0),
      qtyOfProduct: (productId) =>
        Object.values(get().items).filter((i) => i.product.id === productId).reduce((n, i) => n + i.quantity, 0),
      payload: () => ({
        branch_id: get().branchId,
        items: Object.values(get().items).map((i) => ({
          product_id: i.product.id,
          variant_id: i.variantId,
          quantity: i.quantity,
          addons: i.addons.map((a) => ({ name: a.name, price: a.price })),
        })),
      }),
    }),
    { name: "mm_cart_v2" }
  )
);

export const baseLineKey = (productId: number) => `${productId}:0:`;
export { lineKey, unitPriceOf };
