"use client";
import useSWR from "swr";
import { fetcher } from "@/lib/api";
import { useAuth } from "@/store/auth";
import { useMounted } from "@/lib/useMounted";
import Link from "next/link";
export default function CouponsPage() {
  const mounted = useMounted(); const { isAuthed } = useAuth();
  const authed = mounted && isAuthed();
  const { data } = useSWR(authed ? "/coupons" : null, fetcher);
  if (mounted && !authed) return <div className="container-x py-16 text-center text-gray-500">Please <Link href="/login?next=/coupons" className="text-brand">log in</Link>.</div>;
  return (
    <div className="container-x max-w-2xl py-6">
      <h1 className="mb-5 text-2xl font-extrabold">Your coupons</h1>
      <div className="space-y-3">
        {data?.map((c: any) => (
          <div key={c.id} className="card flex items-center justify-between p-5">
            <div><p className="font-bold">{c.title || c.code}</p><p className="text-sm text-gray-500">Min order ₹{c.min_order_amount}{c.expires_at ? ` · till ${c.expires_at}` : ""}</p></div>
            <span className="rounded-lg border-2 border-dashed border-brand px-3 py-1 text-sm font-bold text-brand">{c.code}</span>
          </div>
        ))}
        {data?.length === 0 && <p className="text-gray-500">No coupons available.</p>}
      </div>
    </div>
  );
}
