"use client";
import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { FoodDot } from "./FoodDot";
import { CustomizeSheet } from "./CustomizeSheet";
import { useBranch } from "@/store/branch";
import { useCart, baseLineKey } from "@/store/cart";
import { mediaUrl } from "@/lib/api";
import { useMounted } from "@/lib/useMounted";
import { isCustomizable, type Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const branchStore = useBranch();
  const { add, dec, qtyOfProduct } = useCart();
  const mounted = useMounted();
  const [failed, setFailed] = useState(false);
  const [sheet, setSheet] = useState(false);

  const custom = isCustomizable(product);
  const qty = mounted ? qtyOfProduct(product.id) : 0;
  const price = product.effective_price ?? product.price;
  const hasDiscount = product.discount > 0;
  const img = mediaUrl(product.image);
  const showImg = img && !failed;
  const b = branchStore.branch;

  function onAdd() {
    if (!b) return;
    if (custom) setSheet(true);
    else add(b.id, product);
  }

  return (
    <div className="card flex w-40 shrink-0 flex-col overflow-hidden sm:w-full">
      <Link href={`/product/${product.slug}`} className="relative block aspect-square bg-brand-50">
        {showImg ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={product.name} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" />
        ) : <span className="grid h-full w-full place-items-center text-4xl">🍽️</span>}
        {hasDiscount && (
          <span className="absolute left-1.5 top-1.5 rounded-md bg-brand px-1.5 py-0.5 text-[10px] font-bold text-white">
            {Math.round(product.discount)}% OFF
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-1 p-2.5">
        <div className="flex items-center gap-1.5">
          <FoodDot type={product.food_type} />
          {product.preparation_time && <span className="text-[11px] text-gray-400">{product.preparation_time} min</span>}
        </div>
        <Link href={`/product/${product.slug}`} className="line-clamp-2 text-sm font-semibold leading-tight">{product.name}</Link>

        <div className="mt-auto flex items-center justify-between pt-1.5">
          <div className="text-sm">
            <span className="font-bold">₹{price}</span>
            {hasDiscount && <span className="ml-1 text-xs text-gray-400 line-through">₹{product.price}</span>}
          </div>

          {custom ? (
            <button onClick={onAdd}
              className="relative rounded-lg border border-brand px-3 py-1 text-sm font-bold text-brand hover:bg-brand-50">
              ADD
              {qty > 0 && <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] text-white">{qty}</span>}
            </button>
          ) : qty === 0 ? (
            <button onClick={onAdd} className="rounded-lg border border-brand px-3 py-1 text-sm font-bold text-brand hover:bg-brand-50">ADD</button>
          ) : (
            <div className="flex items-center gap-2 rounded-lg bg-brand px-1.5 py-1 text-white">
              <button aria-label="Remove one" onClick={() => dec(baseLineKey(product.id))}><Minus className="h-4 w-4" /></button>
              <span className="min-w-4 text-center text-sm font-bold">{qty}</span>
              <button aria-label="Add one" onClick={() => b && add(b.id, product)}><Plus className="h-4 w-4" /></button>
            </div>
          )}
        </div>
        {custom && <span className="text-[10px] text-gray-400">Customisable</span>}
      </div>

      {sheet && b && <CustomizeSheet product={product} branchId={b.id} onClose={() => setSheet(false)} />}
    </div>
  );
}
