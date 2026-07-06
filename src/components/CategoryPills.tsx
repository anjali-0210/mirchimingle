"use client";
import Link from "next/link";
import useSWR from "swr";
import { fetcher } from "@/lib/api";
import type { Category } from "@/lib/types";

export function CategoryPills() {
  const { data } = useSWR<Category[]>("/categories", fetcher);
  if (!data?.length) return null;
  return (
    <div className="no-scrollbar container-x mt-4 flex gap-2 overflow-x-auto">
      {data.map((c) => (
         <Link key={c.id} href={`/menu/${c.slug}`} className="chip shrink-0 hover:border-brand hover:text-brand">
          {c.name}
        </Link>
      ))}
    </div>
  );
}
