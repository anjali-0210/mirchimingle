"use client";
import { useCart } from "@/store/cart";
export function CartBadge() {
  const count = useCart((s) => s.count());
  if (!count) return null;
  return (
    <span className="absolute -right-4 -top-2 rounded-full bg-brand px-1.5 text-xs text-white">
      {count}
    </span>
  );
}
