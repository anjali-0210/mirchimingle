"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const SLIDES = [
  { title: "Cravings? Sorted.", sub: "Burgers, momos & more in 30 mins", cta: "Order now", href: "/search", bg: "from-brand to-brand-800" },
  { title: "Daily Tiffin Service", sub: "Home-style meals, your menu, your schedule", cta: "Explore tiffin", href: "/tiffin", bg: "from-orange-500 to-brand-700" },
  { title: "Bulk & Party Orders", sub: "Corporate, weddings & events — live pricing", cta: "Plan an order", href: "/bulk", bg: "from-amber-600 to-brand-700" },
];

export function HeroCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);
  const s = SLIDES[i];
  return (
    <div className="container-x mt-4">
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${s.bg} p-6 text-white sm:p-8`}>
        <h1 className="max-w-md text-2xl font-extrabold sm:text-3xl">{s.title}</h1>
        <p className="mt-1 max-w-sm text-white/85">{s.sub}</p>
        <Link href={s.href} className="btn-accent mt-4">{s.cta}</Link>
        <div className="absolute bottom-3 right-4 flex gap-1.5">
          {SLIDES.map((_, idx) => (
            <button key={idx} aria-label={`Slide ${idx + 1}`} onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-5 bg-white" : "w-1.5 bg-white/50"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
