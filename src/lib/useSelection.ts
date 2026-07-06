"use client";
import { useState, useMemo } from "react";
import type { Product, ProductVariant } from "@/lib/types";
import type { CartAddon } from "@/store/cart";
import { unitPriceOf } from "@/store/cart";

export function useSelection(product: Product) {
  const defaultVariant = product.variants?.find((v) => v.is_default) ?? product.variants?.[0] ?? null;
  const [variant, setVariant] = useState<ProductVariant | null>(defaultVariant);
  const [addons, setAddons] = useState<CartAddon[]>([]);
  const toggleAddon = (a: CartAddon) =>
    setAddons((prev) => (prev.some((x) => x.name === a.name) ? prev.filter((x) => x.name !== a.name) : [...prev, a]));
  const price = useMemo(() => unitPriceOf(product, variant, addons), [product, variant, addons]);
  return { variant, setVariant, addons, toggleAddon, price };
}
