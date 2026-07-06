import { pageMeta } from "@/lib/seo";
import { SearchClient } from "@/components/SearchClient";
import { Suspense } from "react";

export const metadata = pageMeta("Search the menu", "Search burgers, momos, thali, beverages and more.", "/search");

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container-x py-8 text-gray-400">Loading…</div>}>
      <SearchClient />
    </Suspense>
  );
}
