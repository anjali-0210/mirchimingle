"use client";
import useSWR from "swr";
import { Check } from "lucide-react";
import { fetcher, post } from "@/lib/api";
import { useBranch } from "@/store/branch";
import { useAuth } from "@/store/auth";
import { useMounted } from "@/lib/useMounted";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function TiffinClient() {
  const mounted = useMounted();
  const router = useRouter();
  const { branch } = useBranch();
  const { isAuthed } = useAuth();
  const { data: plans } = useSWR(branch ? `/tiffin/plans?branch_id=${branch.id}` : "/tiffin/plans", fetcher);
  const [msg, setMsg] = useState("");

  async function subscribe(plan: any) {
    if (!mounted || !isAuthed()) { router.push("/login?next=/tiffin"); return; }
    try {
      await post("/tiffin/subscribe", {
        tiffin_plan_id: plan.id, branch_id: branch?.id ?? plan.branch_id,
        cycle: plan.cycle === "custom" ? "weekly" : plan.cycle,
        start_date: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
        meal_periods: plan.meal_periods ?? ["lunch"],
      });
      setMsg(`Subscribed to ${plan.name}! Manage it under My orders.`);
    } catch (e: any) { setMsg(e.message); }
  }

  return (
    <div className="container-x py-6">
      <div className="rounded-2xl bg-gradient-to-br from-orange-500 to-brand-700 p-6 text-white">
        <h1 className="text-2xl font-extrabold">Tiffin Subscription</h1>
        <p className="mt-1 max-w-md text-white/85">Home-style meals delivered daily. Weekly & monthly plans, build your own menu, pause anytime.</p>
      </div>

      {msg && <p className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-green-700">{msg}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {plans?.map((p: any) => (
          <div key={p.id} className="card flex flex-col p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">{p.name}</h2>
              <span className="chip capitalize">{p.cycle}</span>
            </div>
            {p.description && <p className="mt-1 text-sm text-gray-500">{p.description}</p>}
            <ul className="mt-3 space-y-1 text-sm text-gray-600">
              {(p.meal_periods ?? []).map((m: string) => (
                <li key={m} className="flex items-center gap-2 capitalize"><Check className="h-4 w-4 text-brand" />{m}</li>
              ))}
            </ul>
            <div className="mt-auto flex items-center justify-between pt-4">
              <span className="text-xl font-extrabold">₹{p.price}<span className="text-sm font-normal text-gray-500">/{p.cycle}</span></span>
              <button className="btn-brand" onClick={() => subscribe(p)}>Subscribe</button>
            </div>
          </div>
        ))}
        {plans?.length === 0 && <p className="text-gray-500">No tiffin plans available yet.</p>}
      </div>
    </div>
  );
}
