import Link from "next/link";
import { MapPin } from "lucide-react";
import { apiServer } from "@/lib/api";
import { pageMeta } from "@/lib/seo";
import type { Branch } from "@/lib/types";

export const metadata = pageMeta("Our Branches", "Find your nearest Mirchi Mingle cloud kitchen and start ordering.", "/branches");

export default async function BranchesPage() {
  const branches = await apiServer<Branch[]>("/branches", []);
  return (
    <div className="container-x py-6">
      <h1 className="mb-1 text-2xl font-extrabold">Our branches</h1>
      <p className="mb-6 text-sm text-gray-500">Menu, prices and delivery vary by location.</p>
      {branches.length === 0 && <p className="text-gray-500">No branches available right now.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {branches.map((b) => (
          <Link key={b.id} href={`/branches/${b.slug}`} className="card p-5 transition hover:shadow-pop">
            <div className="mb-2 flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-brand">
                <MapPin className="h-5 w-5" />
              </span>
              <span className={`rounded-full px-2 py-0.5 text-xs ${b.is_open_now ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                {b.is_open_now ? "Open now" : "Closed"}
              </span>
            </div>
            <h2 className="text-lg font-bold">{b.name}</h2>
            <p className="text-sm text-gray-500">{b.address || b.city}</p>
            <p className="mt-2 text-sm">Delivery ₹{b.delivery_charge}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
