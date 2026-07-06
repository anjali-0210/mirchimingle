"use client";
import useSWR from "swr";
import Link from "next/link";
import { fetcher } from "@/lib/api";
import { useAuth } from "@/store/auth";
import { useMounted } from "@/lib/useMounted";
export default function WalletPage() {
  const mounted = useMounted(); const { isAuthed } = useAuth();
  const authed = mounted && isAuthed();
  const { data } = useSWR(authed ? "/wallet" : null, fetcher);
  if (mounted && !authed) return <div className="container-x py-16 text-center text-gray-500">Please <Link href="/login?next=/wallet" className="text-brand">log in</Link>.</div>;
  return (
    <div className="container-x max-w-2xl py-6">
      <h1 className="mb-5 text-2xl font-extrabold">Wallet</h1>
      <div className="rounded-2xl bg-gradient-to-br from-brand to-brand-800 p-6 text-white">
        <p className="text-sm text-white/80">Balance</p>
        <p className="text-4xl font-extrabold">₹{data?.balance ?? "0.00"}</p>
        <p className="mt-1 text-sm text-white/80">{data?.reward_points ?? 0} reward points</p>
      </div>
      <h2 className="section-title mt-6 mb-3">Transactions</h2>
      <div className="card divide-y">
        {data?.transactions?.map((t: any) => (
          <div key={t.id} className="flex justify-between p-4 text-sm">
            <div><p className="font-medium capitalize">{t.source || t.type}</p><p className="text-xs text-gray-400">{t.created_at?.slice(0,10)}</p></div>
            <span className={t.type === "credit" ? "font-bold text-green-600" : "font-bold text-red-500"}>{t.type === "credit" ? "+" : "-"}₹{t.amount}</span>
          </div>
        ))}
        {(!data?.transactions || data.transactions.length === 0) && <p className="p-4 text-sm text-gray-500">No transactions yet.</p>}
      </div>
    </div>
  );
}
