"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { fetcher, post } from "@/lib/api";
import { useBranch } from "@/store/branch";
import { useAuth } from "@/store/auth";
import { useMounted } from "@/lib/useMounted";
import type { Product } from "@/lib/types";

export function BulkClient() {
  const mounted = useMounted();
  const router = useRouter();
  const { branch, openPicker } = useBranch();
  const { isAuthed } = useAuth();
  const { data: menu } = useSWR<Product[]>(branch ? `/branches/${branch.id}/menu` : null, fetcher);

  const [qty, setQty] = useState<Record<number, number>>({});
  const [occasion, setOccasion] = useState("corporate");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [quote, setQuote] = useState<any>(null);
  const [msg, setMsg] = useState("");

  const items = useMemo(() =>
    Object.entries(qty).filter(([, q]) => q > 0).map(([id, q]) => ({ product_id: Number(id), quantity: q })),
  [qty]);

  async function getQuote() {
    if (!branch || !items.length) return;
    setMsg("");
    try { setQuote(await post("/bulk/quote", { branch_id: branch.id, items })); }
    catch (e: any) { setMsg(e.message); }
  }

  async function submit() {
    if (!mounted || !isAuthed()) { router.push("/login?next=/bulk"); return; }
    if (!branch || !items.length || !date) { setMsg("Add items and a required date."); return; }
    try {
      await post("/bulk", { branch_id: branch.id, occasion, fulfilment: "delivery", required_date: date, requirement_note: note, items });
      setMsg("Request submitted! Our team will review pricing and get back to you.");
      setQty({});
    } catch (e: any) { setMsg(e.message); }
  }

  if (mounted && !branch)
    return <div className="container-x py-10 text-center"><button className="btn-brand" onClick={openPicker}>Select a branch</button></div>;

  return (
    <div className="container-x max-w-3xl py-6">
      <div className="rounded-2xl bg-gradient-to-br from-amber-600 to-brand-700 p-6 text-white">
        <h1 className="text-2xl font-extrabold">Bulk & Corporate Orders</h1>
        <p className="mt-1 text-white/85">Parties, weddings, offices & schools — get live bulk pricing.</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm">Occasion
          <select className="input mt-1" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
            {["corporate", "party", "wedding", "school", "other"].map((o) => <option key={o} value={o} className="capitalize">{o}</option>)}
          </select>
        </label>
        <label className="text-sm">Required date
          <input type="date" className="input mt-1" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
      </div>

      <h2 className="section-title mt-6">Choose items & quantities</h2>
      <div className="mt-3 card divide-y">
        {menu?.map((p) => (
          <div key={p.id} className="flex items-center justify-between gap-3 p-3">
            <div className="min-w-0"><p className="truncate font-medium">{p.name}</p><p className="text-xs text-gray-500">₹{p.effective_price ?? p.price}</p></div>
            <input type="number" min={0} className="w-20 rounded-lg border border-gray-300 px-2 py-1 text-sm"
              value={qty[p.id] ?? ""} onChange={(e) => setQty({ ...qty, [p.id]: Number(e.target.value) })} placeholder="0" />
          </div>
        ))}
      </div>

      <textarea className="input mt-4" rows={2} placeholder="Special requirements (optional)" value={note} onChange={(e) => setNote(e.target.value)} />

      <div className="mt-4 flex items-center gap-3">
        <button className="btn-outline" onClick={getQuote} disabled={!items.length}>Get live quote</button>
        <button className="btn-brand" onClick={submit} disabled={!items.length}>Submit request</button>
      </div>

      {quote && (
        <div className="card mt-4 space-y-1 p-5 text-sm">
          <div className="flex justify-between"><span>Items total</span><span>₹{quote.items_total}</span></div>
          <div className="flex justify-between text-green-600"><span>Bulk discount</span><span>-₹{quote.bulk_discount}</span></div>
          <div className="flex justify-between border-t pt-2 text-base font-bold"><span>Estimated total</span><span>₹{quote.grand_total}</span></div>
          <p className="pt-1 text-xs text-gray-400">Final pricing confirmed by our team after review.</p>
        </div>
      )}
      {msg && <p className="mt-3 rounded-xl bg-brand-50 p-3 text-sm text-brand-800">{msg}</p>}
    </div>
  );
}
