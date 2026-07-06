"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import useSWR from "swr";
import { post, fetcher } from "@/lib/api";
import { useCart } from "@/store/cart";
import { useAuth } from "@/store/auth";
import { useMounted } from "@/lib/useMounted";
import type { Quote } from "@/lib/types";

export default function CheckoutPage() {
  const router = useRouter();
  const mounted = useMounted();
  const { payload, clear, count } = useCart();
  const { isAuthed } = useAuth();
  const authed = mounted && isAuthed();

  const { data: addresses } = useSWR(authed ? "/addresses" : null, fetcher);
  const [addressId, setAddressId] = useState<number | null>(null);
  const [coupon, setCoupon] = useState("");
  const [tip, setTip] = useState(0);
  const [method, setMethod] = useState("cod");
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);

  async function refresh() {
    setError("");
    const body = payload();
    if (!body.branch_id || !body.items.length) return;
    try {
      setQuote(await post<Quote>("/cart/quote", { ...body, coupon_code: coupon || undefined, tip }));
    } catch (e: any) { setError(e.message); }
  }
  useEffect(() => { if (mounted) refresh(); /* eslint-disable-next-line */ }, [tip, mounted]);

  async function placeOrder() {
    if (!authed) { router.push("/login?next=/checkout"); return; }
    setPlacing(true); setError("");
    try {
      const order = await post("/orders", {
        ...payload(), coupon_code: coupon || undefined, tip,
        address_id: addressId, payment_method: method,
      });
      clear();
      router.push(`/orders/${order.id}?placed=1`);
    } catch (e: any) { setError(e.message); } finally { setPlacing(false); }
  }

  if (mounted && count() === 0)
    return <div className="container-x py-16 text-center text-gray-500">Your cart is empty. <Link href="/search" className="text-brand">Add items</Link></div>;

  return (
    <div className="container-x max-w-xl py-6">
      <h1 className="mb-5 text-2xl font-extrabold">Checkout</h1>

      {/* Address */}
      <div className="card mb-4 p-5">
        <h2 className="mb-2 font-bold">Delivery address</h2>
        {!authed && <p className="text-sm text-gray-500">You’ll pick an address after logging in.</p>}
        {authed && addresses?.length === 0 && (
          <p className="text-sm text-gray-500">No saved addresses. <Link href="/addresses" className="text-brand">Add one →</Link></p>
        )}
        <div className="space-y-2">
          {addresses?.map((a: any) => (
            <label key={a.id} className={`flex cursor-pointer gap-3 rounded-xl border p-3 ${addressId === a.id ? "border-brand bg-brand-50" : "border-gray-200"}`}>
              <input type="radio" name="addr" checked={addressId === a.id} onChange={() => setAddressId(a.id)} />
              <span className="text-sm"><b className="capitalize">{a.label}</b> · {a.address_line}, {a.city}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Coupon + tip */}
      <div className="card mb-4 space-y-4 p-5">
        <div className="flex gap-2">
          <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" className="input" />
          <button className="btn-outline" onClick={refresh}>Apply</button>
        </div>
        <div>
          <p className="mb-1 text-sm font-medium">Tip your delivery partner <span className="text-gray-400">(100% goes to them)</span></p>
          <div className="flex flex-wrap gap-2">
            {[0, 20, 30, 50].map((t) => (
              <button key={t} onClick={() => setTip(t)} className={`btn ${tip === t ? "btn-brand" : "btn-outline"}`}>{t === 0 ? "No tip" : `₹${t}`}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Payment */}
      <div className="card mb-4 p-5">
        <h2 className="mb-2 font-bold">Payment</h2>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {[["cod", "Cash on Delivery"], ["razorpay", "UPI / Card (Razorpay)"], ["wallet", "Wallet"], ["phonepe", "PhonePe"]].map(([v, label]) => (
            <button key={v} onClick={() => setMethod(v)} className={`btn ${method === v ? "btn-brand" : "btn-outline"}`}>{label}</button>
          ))}
        </div>
      </div>

      {/* Summary */}
      {quote && (
        <div className="card mb-4 space-y-1 p-5 text-sm">
          <Row label="Items" value={quote.items_total} />
          {quote.discount_total > 0 && <Row label="Discount" value={-quote.discount_total} accent />}
          <Row label="Tax (GST)" value={quote.tax_total} />
          <Row label="Delivery" value={quote.delivery_charge} />
          {quote.tip_amount > 0 && <Row label="Tip" value={quote.tip_amount} />}
          <div className="flex justify-between border-t pt-2 text-base font-bold"><span>Total</span><span>₹{quote.grand_total.toFixed(2)}</span></div>
        </div>
      )}

      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
      <button className="btn-brand w-full" onClick={placeOrder} disabled={placing}>
        {placing ? "Placing…" : authed ? `Place order${quote ? ` · ₹${quote.grand_total.toFixed(0)}` : ""}` : "Login & place order"}
      </button>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-600">{label}</span>
      <span className={accent ? "text-green-600" : ""}>₹{value.toFixed(2)}</span>
    </div>
  );
}
