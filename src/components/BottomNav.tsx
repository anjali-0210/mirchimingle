"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, ShoppingBag, Receipt, User } from "lucide-react";
import { useCart } from "@/store/cart";
import { useMounted } from "@/lib/useMounted";

const TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/search", label: "Search", icon: Search },
  { href: "/cart", label: "Cart", icon: ShoppingBag },
  { href: "/orders", label: "Orders", icon: Receipt },
  { href: "/profile", label: "Account", icon: User },
];

export function BottomNav() {
  const path = usePathname();
  const count = useCart((s) => s.count());
  const mounted = useMounted();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white md:hidden">
      <ul className="mx-auto flex max-w-md">
        {TABS.map((t) => {
          const active = path === t.href;
          const Icon = t.icon;
          return (
            <li key={t.href} className="flex-1">
              <Link href={t.href}
                className={`relative flex flex-col items-center gap-0.5 py-2 text-[11px] ${active ? "text-brand" : "text-gray-500"}`}>
                <Icon className="h-5 w-5" />
                {t.label}
                {t.href === "/cart" && mounted && count > 0 && (
                  <span className="absolute right-5 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[9px] font-bold text-white">
                    {count}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
