"use client";
import useSWR from "swr";
import { MapPin, X, Check } from "lucide-react";
import { fetcher } from "@/lib/api";
import { useBranch } from "@/store/branch";
import type { Branch } from "@/lib/types";

export function BranchModal({ dismissable = true }: { dismissable?: boolean }) {
  const { branch, setBranch, closePicker } = useBranch();
  const { data, isLoading, error } = useSWR<Branch[]>("/branches", fetcher);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="dialog" aria-modal="true" aria-label="Select a branch">
      <div className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-pop sm:rounded-3xl">
        <div className="mb-1 flex items-center justify-between">
          <h2 className="text-lg font-bold">Choose your branch</h2>
          {dismissable && (
            <button onClick={closePicker} aria-label="Close" className="rounded-lg p-1 hover:bg-gray-100">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
        <p className="mb-4 text-sm text-gray-500">Menu, prices & delivery vary by location.</p>

        {isLoading && <p className="py-6 text-center text-gray-400">Loading branches…</p>}
        {error && <p className="py-6 text-center text-red-500">Couldn’t load branches. Is the API running?</p>}

        <ul className="max-h-[55vh] space-y-2 overflow-y-auto">
          {data?.map((b) => {
            const active = branch?.id === b.id;
            return (
              <li key={b.id}>
                <button onClick={() => setBranch(b)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition
                    ${active ? "border-brand bg-brand-50" : "border-gray-200 hover:border-brand-300"}`}>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-brand">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{b.name}</span>
                    <span className="block truncate text-xs text-gray-500">
                      {b.city} · Delivery ₹{b.delivery_charge}
                    </span>
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] ${b.is_open_now ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                    {b.is_open_now ? "Open" : "Closed"}
                  </span>
                  {active && <Check className="h-5 w-5 text-brand" />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
