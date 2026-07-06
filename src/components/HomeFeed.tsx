"use client";
import useSWR from "swr";
import { fetcher } from "@/lib/api";
import { useBranch } from "@/store/branch";
import { useMounted } from "@/lib/useMounted";
import { Section } from "./Section";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/types";

function Skeleton() {
  return (
    <div className="container-x mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-56 animate-pulse rounded-2xl bg-gray-100" />
      ))}
    </div>
  );
}

export function HomeFeed() {
  const mounted = useMounted();
  const { branch, openPicker } = useBranch();
  const { data, isLoading } = useSWR<Product[]>(
    branch ? `/branches/${branch.id}/menu` : null, fetcher
  );

  if (!mounted) return <Skeleton />;
  if (!branch)
    return (
      <div className="container-x mt-8 text-center">
        <button onClick={openPicker} className="btn-brand">Select a branch to see the menu</button>
      </div>
    );
  if (isLoading) return <Skeleton />;

  const products = data ?? [];
  const special = products.filter((p) => p.discount > 0);
  const mostOrdered = products.slice(0, 12);
  const specials = (special.length ? special : products.slice(12, 24));

  return (
    <>
      {mostOrdered.length > 0 && (
        <Section title="Most ordered" subtitle="Crowd favourites at this branch" href={`/branches/${branch.slug}`}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {mostOrdered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </Section>
      )}
      {specials.length > 0 && (
        <Section title="Our specials" subtitle="Chef’s picks & best deals" href={`/branches/${branch.slug}`}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {specials.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </Section>
      )}
      {products.length === 0 && (
        <p className="container-x mt-8 text-center text-gray-500">No items available at this branch yet.</p>
      )}
    </>
  );
}