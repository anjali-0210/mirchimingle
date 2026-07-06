"use client";
import Link from "next/link";
import useSWR from "swr";
import { fetcher } from "@/lib/api";
import { useBranch } from "@/store/branch";
import { useMounted } from "@/lib/useMounted";
import { CategoryRail } from "./CategoryRail";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/types";

function titleize(slug: string) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function MenuCategory({ slug }: { slug: string }) {
  const mounted = useMounted();
  const { branch, openPicker } = useBranch();
  const { data, isLoading } = useSWR<Product[]>(branch ? `/branches/${branch.id}/menu` : null, fetcher);

  if (mounted && !branch)
    return (
      <div className="container-x py-10 text-center">
        <button onClick={openPicker} className="btn-brand">Select a branch to browse the menu</button>
      </div>
    );

  const items = (data ?? []).filter((p) => p.category?.slug === slug);
  const title = items[0]?.category?.name ?? titleize(slug);

  return (
    <div className="py-5">
      <CategoryRail activeSlug={slug} />
      <div className="container-x">
        <nav className="mb-2 mt-3 text-xs text-gray-400">
          <Link href="/" className="hover:text-brand">Home</Link> ›{" "}
          <span className="text-gray-600">{title}</span>
        </nav>
        <h1 className="mb-4 text-2xl font-extrabold">{title}</h1>

        {isLoading && <p className="text-gray-400">Loading…</p>}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        {mounted && !isLoading && items.length === 0 && (
          <p className="mt-10 text-center text-gray-500">No items in {title} at this branch yet.</p>
        )}
      </div>
    </div>
  );
}
