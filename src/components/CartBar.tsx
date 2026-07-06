"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/store/cart";
import { useMounted } from "@/lib/useMounted";

/** Sticky "N items · ₹X — View cart" bar, hidden on cart/checkout. */
export function CartBar() {
  const path = usePathname();
  const { count, subtotal } = useCart();
  const mounted = useMounted();
  const n = mounted ? count() : 0;
  if (!n || ["/cart", "/checkout"].includes(path)) return null;
  return (
    <div className="fixed inset-x-0 bottom-16 z-40 px-4 md:bottom-4">
      <Link href="/cart"
        className="mx-auto flex max-w-md items-center justify-between rounded-2xl bg-brand px-4 py-3 text-white shadow-pop">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <ShoppingBag className="h-5 w-5" /> {n} item{n > 1 ? "s" : ""} · ₹{subtotal().toFixed(0)}
        </span>
        <span className="text-sm font-bold">View cart →</span>
      </Link>
    </div>
  );
}
