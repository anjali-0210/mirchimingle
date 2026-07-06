"use client";
import useSWR from "swr";
import Link from "next/link";
import { fetcher } from "@/lib/api";
import { useAuth } from "@/store/auth";
import { useMounted } from "@/lib/useMounted";
export default function NotificationsPage() {
  const mounted = useMounted(); const { isAuthed } = useAuth();
  const authed = mounted && isAuthed();
  const { data } = useSWR(authed ? "/notifications" : null, fetcher);
  if (mounted && !authed) return <div className="container-x py-16 text-center text-gray-500">Please <Link href="/login?next=/notifications" className="text-brand">log in</Link>.</div>;
  return (
    <div className="container-x max-w-2xl py-6">
      <h1 className="mb-5 text-2xl font-extrabold">Notifications</h1>
      <div className="space-y-2">
        {data?.map((n: any) => {
          const d = typeof n.data === "string" ? (() => { try { return JSON.parse(n.data); } catch { return {}; } })() : n.data;
          return (
            <div key={n.id} className={`card p-4 ${n.read_at ? "opacity-70" : ""}`}>
              <p className="text-sm font-medium">{d?.title || n.type}</p>
              {d?.body && <p className="text-sm text-gray-500">{d.body}</p>}
            </div>
          );
        })}
        {data?.length === 0 && <p className="text-gray-500">You’re all caught up.</p>}
      </div>
    </div>
  );
}
