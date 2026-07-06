"use client";
import type { Product, ProductVariant } from "@/lib/types";
import type { CartAddon } from "@/store/cart";
import { FoodDot } from "./FoodDot";

export function ProductOptions({
  product, variant, setVariant, addons, toggleAddon,
}: {
  product: Product;
  variant: ProductVariant | null;
  setVariant: (v: ProductVariant | null) => void;
  addons: CartAddon[];
  toggleAddon: (a: CartAddon) => void;
}) {
  const hasVariants = (product.variants?.length ?? 0) > 0;
  const groups = (product.addons ?? []).reduce<Record<string, typeof product.addons>>((acc, a) => {
    (acc[a.group] ||= []).push(a); return acc;
  }, {});

  return (
    <div className="space-y-5">
      {hasVariants && (
        <div>
          <p className="mb-2 text-sm font-bold">Choose size / variant</p>
          <div className="space-y-2">
            {product.variants!.map((v) => (
              <label key={v.id}
                className={`flex cursor-pointer items-center justify-between rounded-xl border p-3 ${variant?.id === v.id ? "border-brand bg-brand-50" : "border-gray-200"}`}>
                <span className="flex items-center gap-2 text-sm font-medium">
                  <input type="radio" name="variant" checked={variant?.id === v.id} onChange={() => setVariant(v)} />
                  {v.name}
                </span>
                <span className="text-sm text-gray-600">
                  {(() => {
                    const base = product.effective_price ?? product.price;
                    const m = Number(v.price_modifier);
                    return m > 0 ? `+₹${v.price_modifier}` : m < 0 ? `−₹${Math.abs(m)}` : `₹${base}`;
                  })()}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {Object.entries(groups).map(([group, items]) => (
        <div key={group}>
          <p className="mb-2 text-sm font-bold">{group}</p>
          <div className="space-y-2">
            {items!.map((a) => {
              const checked = addons.some((x) => x.name === a.name);
              return (
                <label key={a.id}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border p-3 ${checked ? "border-brand bg-brand-50" : "border-gray-200"}`}>
                  <span className="flex items-center gap-2 text-sm font-medium">
                    <input type="checkbox" checked={checked} onChange={() => toggleAddon({ id: a.id, name: a.name, price: Number(a.price) })} />
                    <FoodDot type="veg" className="scale-90" />{a.name}
                  </span>
                  <span className="text-sm text-gray-600">+₹{a.price}</span>
                </label>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
