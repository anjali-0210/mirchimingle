"use client";
import { useState } from "react";
import Link from "next/link";
import useSWR, { mutate } from "swr";
import { Trash2 } from "lucide-react";
import { fetcher, post, del } from "@/lib/api";
import { useAuth } from "@/store/auth";
import { useMounted } from "@/lib/useMounted";

const EMPTY = { label: "home", address_line: "", flat_no: "", landmark: "", city: "", pincode: "", contact_phone: "" };

export default function AddressesPage() {
  const mounted = useMounted(); const { isAuthed } = useAuth();
  const authed = mounted && isAuthed();
  const { data } = useSWR(authed ? "/addresses" : null, fetcher);
  const [form, setForm] = useState<any>(EMPTY);
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    try { await post("/addresses", form); setForm(EMPTY); mutate("/addresses"); }
    finally { setSaving(false); }
  }
  async function remove(id: number) { await del(`/addresses/${id}`); mutate("/addresses"); }

  if (mounted && !authed) return <div className="container-x py-16 text-center text-gray-500">Please <Link href="/login?next=/addresses" className="text-brand">log in</Link>.</div>;

  return (
    <div className="container-x max-w-2xl py-6">
      <h1 className="mb-5 text-2xl font-extrabold">Saved addresses</h1>
      <div className="space-y-2">
        {data?.map((a: any) => (
          <div key={a.id} className="card flex items-start justify-between p-4">
            <div><p className="font-semibold capitalize">{a.label}</p><p className="text-sm text-gray-500">{a.flat_no} {a.address_line}, {a.city} {a.pincode}</p></div>
            <button onClick={() => remove(a.id)} className="text-gray-400 hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>

      <h2 className="section-title mt-6 mb-3">Add new address</h2>
      <div className="card grid gap-3 p-5 sm:grid-cols-2">
        <select className="input" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })}>
          {["home", "office", "other"].map((l) => <option key={l} value={l} className="capitalize">{l}</option>)}
        </select>
        <input className="input" placeholder="Flat / House no" value={form.flat_no} onChange={(e) => setForm({ ...form, flat_no: e.target.value })} />
        <input className="input sm:col-span-2" placeholder="Address line" value={form.address_line} onChange={(e) => setForm({ ...form, address_line: e.target.value })} />
        <input className="input" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
        <input className="input" placeholder="Pincode" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} />
        <button className="btn-brand sm:col-span-2" onClick={save} disabled={saving || !form.address_line}>{saving ? "Saving…" : "Save address"}</button>
      </div>
    </div>
  );
}
