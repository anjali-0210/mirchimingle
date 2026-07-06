"use client";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/store/cart";
import { useBranch } from "@/store/branch";
import { useMounted } from "@/lib/useMounted";

export default function CartPage() {
  const mounted = useMounted();
  const { items, inc, dec, setQty, subtotal, count } = useCart();
  const { branch } = useBranch();
  const lines = Object.values(items);

  if (!mounted) return <div className="container-x py-10 text-gray-400">Loading…</div>;

  if (!lines.length)
    return (
      <div className="container-x py-16 text-center">
        <p className="text-5xl">🛒</p>
        <p className="mt-3 text-gray-500">Your cart is empty.</p>
        <Link href="/search" className="btn-brand mt-4">Browse menu</Link>
      </div>
    );

  return (
    <div className="container-x max-w-2xl py-6">
      <h1 className="mb-1 text-2xl font-extrabold">Your cart</h1>
      {branch && <p className="mb-4 text-sm text-gray-500">From {branch.name}</p>}

      <div className="card divide-y">
        {lines.map((l) => (
          <div key={l.key} className="flex items-start gap-3 p-4">
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{l.product.name}</p>
              {l.variantName && <p className="text-xs text-gray-500">{l.variantName}</p>}
              {l.addons.length > 0 && (
                <p className="text-xs text-gray-500">+ {l.addons.map((a) => a.name).join(", ")}</p>
              )}
              <p className="mt-0.5 text-sm text-gray-500">₹{l.unitPrice} each</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-brand px-1.5 py-1 text-brand">
              <button aria-label="Decrease" onClick={() => dec(l.key)}><Minus className="h-4 w-4" /></button>
              <span className="min-w-5 text-center text-sm font-bold">{l.quantity}</span>
              <button aria-label="Increase" onClick={() => inc(l.key)}><Plus className="h-4 w-4" /></button>
            </div>
            <div className="w-16 text-right font-bold">₹{(l.unitPrice * l.quantity).toFixed(0)}</div>
            <button aria-label="Remove item" onClick={() => setQty(l.key, 0)} className="text-gray-400 hover:text-red-500">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{count()} item{count() > 1 ? "s" : ""}</p>
          <p className="text-lg font-bold">Subtotal ₹{subtotal().toFixed(0)}</p>
        </div>
        <Link href="/checkout" className="btn-brand">Proceed to checkout</Link>
      </div>
      <p className="mt-2 text-xs text-gray-400">Taxes, delivery &amp; coupons applied at checkout.</p>
    </div>
  );
}
