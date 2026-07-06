"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import { Search } from "lucide-react";
import { fetcher } from "@/lib/api";
import { useBranch } from "@/store/branch";
import { useMounted } from "@/lib/useMounted";
import { ProductCard } from "./ProductCard";
import { CategoryRail } from "./CategoryRail";
import type { Product } from "@/lib/types";

export function SearchClient() {
  const mounted = useMounted();
  const params = useSearchParams();
  const { branch, openPicker } = useBranch();
  const [q, setQ] = useState(params.get("q") || "");
  const categoryId = params.get("category");

  const { data } = useSWR<Product[]>(branch ? `/branches/${branch.id}/menu` : null, fetcher);

  const results = useMemo(() => {
    let list = data ?? [];
    if (categoryId) list = list.filter((p) => String(p.category?.id) === categoryId);
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(s) || p.description?.toLowerCase().includes(s));
    }
    return list;
  }, [data, q, categoryId]);

  if (mounted && !branch)
    return (
      <div className="container-x py-10 text-center">
        <button onClick={openPicker} className="btn-brand">Select a branch to search</button>
      </div>
    );

  return (
    <div className="py-5">
      <CategoryRail activeId={categoryId ? Number(categoryId) : undefined} />
      <div className="container-x">
      <label className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-3.5 py-2.5">
        <Search className="h-5 w-5 text-brand" />
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="Search dishes…" className="w-full text-sm outline-none" />
      </label>

      <p className="mt-3 text-sm text-gray-500">
        {results.length} result{results.length === 1 ? "" : "s"}{q ? ` for “${q}”` : ""}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {results.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      {mounted && results.length === 0 && (
        <p className="mt-10 text-center text-gray-500">No dishes found. Try another search.</p>
      )}
      </div>
    </div>
  );
}