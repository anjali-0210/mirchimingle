"use client";
import { useEffect, useMemo, useState } from "react";
import { useBranch } from "@/store/branch";
import { ProductCard } from "./ProductCard";
import type { Branch, Product } from "@/lib/types";

export function BranchMenu({ branch, menu }: { branch: Branch; menu: Product[] }) {
  const { branch: current, setBranch } = useBranch();
  const [active, setActive] = useState<string>("All");

  // adopt this branch for cart/context when landing on its page
  useEffect(() => {
    if (current?.id !== branch.id) setBranch(branch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branch.id]);

  const groups = useMemo(() => {
    const map: Record<string, Product[]> = {};
    for (const p of menu) {
      const c = p.category?.name || "Others";
      (map[c] ||= []).push(p);
    }
    return map;
  }, [menu]);

  const cats = ["All", ...Object.keys(groups)];
  const visible = active === "All" ? groups : { [active]: groups[active] || [] };

  return (
    <div className="container-x py-5">
      <div className="mb-4">
        <h1 className="text-2xl font-extrabold">{branch.name}</h1>
        <p className="text-sm text-gray-500">
          {branch.city} · Delivery ₹{branch.delivery_charge}
          {branch.min_order_amount ? ` · Min ₹${branch.min_order_amount}` : ""}
        </p>
      </div>

      {/* category chips */}
      <div className="no-scrollbar sticky top-[104px] z-10 -mx-4 flex gap-2 overflow-x-auto bg-gray-50 px-4 py-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setActive(c)}
            className={`chip shrink-0 ${active === c ? "border-brand bg-brand text-white" : "hover:border-brand"}`}>
            {c}
          </button>
        ))}
      </div>

      {menu.length === 0 && <p className="mt-8 text-center text-gray-500">No items available yet.</p>}

      {Object.entries(visible).map(([cat, items]) => (
        <section key={cat} className="mt-6">
          <h2 className="section-title mb-3">{cat}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {items?.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
