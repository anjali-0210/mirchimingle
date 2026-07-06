import Link from "next/link";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Offers & Coupons", "Latest food delivery offers, discount coupons and cashback at Mirchi Mingle.", "/offers");
const OFFERS = [
  { code: "WELCOME50", title: "50% off your first order", sub: "Up to ₹100 off. New users only." },
  { code: "FREEDEL", title: "Free delivery", sub: "On orders above ₹299." },
  { code: "TIFFIN10", title: "10% off tiffin plans", sub: "On weekly & monthly subscriptions." },
  { code: "BULK15", title: "15% off bulk orders", sub: "Corporate & party orders." },
];
export default function OffersPage() {
  return (
    <div className="container-x max-w-2xl py-6">
      <h1 className="mb-5 text-2xl font-extrabold">Offers & coupons</h1>
      <div className="space-y-3">
        {OFFERS.map((o) => (
          <div key={o.code} className="card flex items-center justify-between p-5">
            <div><h2 className="font-bold">{o.title}</h2><p className="text-sm text-gray-500">{o.sub}</p></div>
            <span className="rounded-lg border-2 border-dashed border-brand px-3 py-1 text-sm font-bold text-brand">{o.code}</span>
          </div>
        ))}
      </div>
      <Link href="/search" className="btn-brand mt-6">Start ordering</Link>
    </div>
  );
}
