"use client";
import { X } from "lucide-react";
import { useCart } from "@/store/cart";
import { useSelection } from "@/lib/useSelection";
import { ProductOptions } from "./ProductOptions";
import { FoodDot } from "./FoodDot";
import type { Product } from "@/lib/types";

export function CustomizeSheet({ product, branchId, onClose }: { product: Product; branchId: number; onClose: () => void }) {
  const add = useCart((s) => s.add);
  const { variant, setVariant, addons, toggleAddon, price } = useSelection(product);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4" role="dialog" aria-modal="true">
      <div className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white shadow-pop sm:rounded-3xl">
        <div className="sticky top-0 flex items-center justify-between border-b bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <FoodDot type={product.food_type} />
            <h2 className="text-lg font-bold">{product.name}</h2>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-lg p-1 hover:bg-gray-100"><X className="h-5 w-5" /></button>
        </div>
        <div className="px-5 py-4">
          <ProductOptions product={product} variant={variant} setVariant={setVariant} addons={addons} toggleAddon={toggleAddon} />
        </div>
        <div className="sticky bottom-0 border-t bg-white p-4">
          <button className="btn-brand w-full" onClick={() => { add(branchId, product, { variant, addons }); onClose(); }}>
            Add item · ₹{price.toFixed(0)}
          </button>
        </div>
      </div>
    </div>
  );
}
