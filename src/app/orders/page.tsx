"use client";
import Link from "next/link";
import useSWR from "swr";
import { fetcher } from "@/lib/api";
import { useAuth } from "@/store/auth";
import { useMounted } from "@/lib/useMounted";

const STATUS_COLOR: Record<string, string> = {
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-600", rejected: "bg-red-100 text-red-600",
  out_for_delivery: "bg-amber-100 text-amber-700",
};

export default function OrdersPage() {
  const mounted = useMounted();
  const { isAuthed } = useAuth();
  const authed = mounted && isAuthed();
  const { data, isLoading } = useSWR(authed ? "/orders" : null, fetcher);

  if (mounted && !authed)
    return <div className="container-x py-16 text-center text-gray-500">Please <Link href="/login?next=/orders" className="text-brand">log in</Link> to see your orders.</div>;
  if (isLoading || !mounted) return <div className="container-x py-10 text-gray-400">Loading…</div>;

  const orders = data?.data ?? [];
  return (
    <div className="container-x max-w-2xl py-6">
      <h1 className="mb-5 text-2xl font-extrabold">My orders</h1>
      {orders.length === 0 && <p className="text-gray-500">No orders yet.</p>}
      <div className="space-y-3">
        {orders.map((o: any) => (
          <Link key={o.id} href={`/orders/${o.id}`} className="card flex items-center justify-between p-4 hover:shadow-pop">
            <div>
              <p className="font-semibold">{o.order_number}</p>
              <p className="text-sm text-gray-500">{o.branch?.name} · {o.items?.length ?? 0} items</p>
            </div>
            <div className="text-right">
              <p className="font-bold">₹{o.grand_total}</p>
              <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${STATUS_COLOR[o.status] || "bg-gray-100 text-gray-600"}`}>
                {o.status.replace(/_/g, " ")}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
