"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, MapPin, Wallet, Ticket, Receipt, Bell, LifeBuoy, LogOut, Store } from "lucide-react";
import { useAuth } from "@/store/auth";
import { useBranch } from "@/store/branch";
import { useMounted } from "@/lib/useMounted";

const LINKS = [
  ["/orders", "My orders", Receipt], ["/wallet", "Wallet & rewards", Wallet],
  ["/coupons", "Coupons", Ticket], ["/addresses", "Addresses", MapPin],
  ["/notifications", "Notifications", Bell], ["/support", "Help & support", LifeBuoy],
] as const;

export default function ProfilePage() {
  const mounted = useMounted();
  const router = useRouter();
  const { user, isAuthed, logout } = useAuth();
  const { branch, openPicker } = useBranch();

  if (mounted && !isAuthed())
    return (
      <div className="container-x max-w-md py-16 text-center">
        <p className="text-5xl">👋</p>
        <h1 className="mt-3 text-xl font-bold">Welcome to Mirchi Mingle</h1>
        <p className="mt-1 text-gray-500">Log in to see your orders, wallet and more.</p>
        <Link href="/login?next=/profile" className="btn-brand mt-5">Login / Sign up</Link>
      </div>
    );

  return (
    <div className="container-x max-w-md py-6">
      <div className="card p-5">
        <p className="text-lg font-bold">{mounted ? user?.name : ""}</p>
        <p className="text-sm text-gray-500">{mounted ? (user?.phone || user?.email) : ""}</p>
      </div>

      <button onClick={openPicker} className="card mt-4 flex w-full items-center gap-3 p-4 text-left">
        <Store className="h-5 w-5 text-brand" />
        <span className="flex-1"><span className="block text-sm text-gray-500">Current branch</span><span className="font-semibold">{mounted && branch ? branch.name : "Select"}</span></span>
        <ChevronRight className="h-5 w-5 text-gray-300" />
      </button>

      <div className="card mt-4 divide-y">
        {LINKS.map(([href, label, Icon]) => (
          <Link key={href} href={href} className="flex items-center gap-3 p-4">
            <Icon className="h-5 w-5 text-brand" /><span className="flex-1 font-medium">{label}</span>
            <ChevronRight className="h-5 w-5 text-gray-300" />
          </Link>
        ))}
      </div>

      <button onClick={() => { logout(); router.push("/"); }} className="btn-outline mt-4 w-full text-red-600">
        <LogOut className="h-4 w-4" /> Log out
      </button>
    </div>
  );
}
