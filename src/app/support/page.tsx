"use client";
import { useState } from "react";
import Link from "next/link";
import useSWR, { mutate } from "swr";
import { fetcher, post } from "@/lib/api";
import { useAuth } from "@/store/auth";
import { useMounted } from "@/lib/useMounted";

export default function SupportPage() {
  const mounted = useMounted(); const { isAuthed } = useAuth();
  const authed = mounted && isAuthed();
  const { data } = useSWR(authed ? "/support" : null, fetcher);
  const [subject, setSubject] = useState(""); const [category, setCategory] = useState("order"); const [message, setMessage] = useState("");

  async function submit() {
    await post("/support", { subject, category, message });
    setSubject(""); setMessage(""); mutate("/support");
  }
  if (mounted && !authed) return <div className="container-x py-16 text-center text-gray-500">Please <Link href="/login?next=/support" className="text-brand">log in</Link> to contact support.</div>;

  return (
    <div className="container-x max-w-2xl py-6">
      <h1 className="mb-5 text-2xl font-extrabold">Help & support</h1>
      <div className="card grid gap-3 p-5">
        <input className="input" placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
          {["order", "payment", "delivery", "tiffin", "bulk", "other"].map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
        </select>
        <textarea className="input" rows={3} placeholder="How can we help?" value={message} onChange={(e) => setMessage(e.target.value)} />
        <button className="btn-brand" onClick={submit} disabled={!subject || !message}>Submit ticket</button>
      </div>

      <h2 className="section-title mt-6 mb-3">Your tickets</h2>
      <div className="space-y-2">
        {data?.map((t: any) => (
          <div key={t.id} className="card p-4">
            <div className="flex justify-between"><p className="font-semibold">{t.subject}</p><span className="chip capitalize">{t.status?.replace(/_/g," ")}</span></div>
            <p className="text-xs text-gray-400">{t.ticket_number} · {t.category}</p>
          </div>
        ))}
        {data?.length === 0 && <p className="text-gray-500">No tickets yet.</p>}
      </div>
    </div>
  );
}
