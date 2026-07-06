"use client";
import { use } from "react";
import Link from "next/link";
import useSWR from "swr";
import { 
  CheckCircle2, 
  Circle, 
  ClipboardCheck, 
  ChefHat, 
  Bell, 
  Bike, 
  PackageCheck 
} from "lucide-react";
import { fetcher } from "@/lib/api";
import { useMounted } from "@/lib/useMounted";

const STEPS = [
  ["confirmed", "Order confirmed"], ["preparing", "Preparing your food"],
  ["ready", "Ready"], ["out_for_delivery", "Out for delivery"], ["delivered", "Delivered"],
];

// स्टेटस के अनुसार एनिमेटेड आइकॉन्स की मैपिंग
const STATUS_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  confirmed: ClipboardCheck, 
  preparing: ChefHat,        
  ready: Bell,               
  out_for_delivery: Bike,    
  delivered: PackageCheck,   
};

export default function OrderTrackingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const mounted = useMounted();
  const { data: o, isLoading } = useSWR(mounted ? `/orders/${id}` : null, fetcher, { refreshInterval: 15000 });

  if (isLoading || !mounted) return <div className="container-x py-10 text-gray-400">Loading…</div>;
  if (!o) return <div className="container-x py-10 text-center text-gray-500">Order not found.</div>;

  const idx = STEPS.findIndex((s) => s[0] === o.status);
  const cancelled = ["cancelled", "rejected"].includes(o.status);

  return (
    <div className="container-x max-w-xl py-6">
      {/* कस्टम हाई-एंड एनीमेशन कीफ्रेम्स */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes premium-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        @keyframes premium-cook {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.08) rotate(4deg); }
        }
        @keyframes premium-ring {
          0%, 100% { transform: rotate(0deg); }
          20%, 60% { transform: rotate(-10deg); }
          40%, 80% { transform: rotate(10deg); }
        }
        @keyframes premium-drive {
          0%, 100% { transform: translateX(0) translateY(0); }
          25% { transform: translateX(1.5px) translateY(-0.5px); }
          75% { transform: translateX(-1px) translateY(0); }
        }
        @keyframes premium-pop {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        .animate-premium-float { animation: premium-float 2.5s ease-in-out infinite; }
        .animate-premium-cook { animation: premium-cook 2s ease-in-out infinite; }
        .animate-premium-ring { animation: premium-ring 1.2s ease-in-out infinite; }
        .animate-premium-drive { animation: premium-drive 0.6s ease-in-out infinite; }
        .animate-premium-pop { animation: premium-pop 2s ease-in-out infinite; }
      `}} />

      <Link href="/orders" className="text-sm text-brand font-semibold hover:underline">← All orders</Link>
      <h1 className="mt-2 text-2xl font-extrabold text-gray-900 tracking-tight">{o.order_number}</h1>
      <p className="text-sm text-gray-500 font-medium">{o.branch?.name} · {o.type} · ₹{o.grand_total}</p>

      {cancelled ? (
        <div className="card mt-5 p-5 text-center text-red-600 bg-red-50 border border-red-100 rounded-2xl">
          This order was {o.status}.
        </div>
      ) : (
        <div className="card mt-5 p-6 border border-gray-100/80 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] bg-white">
          
          {/* आकर्षक लाइव स्टेटस ईटीए विजेट */}
          {o.eta_minutes && o.status !== "delivered" && (
            <div className="mb-6 rounded-2xl bg-gradient-to-r from-emerald-50/80 to-teal-50/40 border border-emerald-100/60 p-3.5 flex items-center justify-center md:justify-start gap-2.5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <p className="text-sm font-bold text-emerald-800">
                Arriving in ~{o.eta_minutes} min
              </p>
            </div>
          )}

          {/* 1. Mobile View Tracker (वर्टिकल लिस्ट) */}
          <ol className="space-y-4 md:hidden">
            {STEPS.map(([key, label], i) => {
              const done = idx >= i && idx !== -1;
              const isCurrent = idx === i && o.status !== "delivered";
              const isCompleted = done && !isCurrent;
              const StatusIcon = STATUS_ICONS[key] || CheckCircle2;

              return (
                <li key={key} className="flex items-center gap-4">
                  {isCurrent ? (
                    /* वर्तमान एक्टिव स्टेप (स्टेटस विशिष्ट एनिमेटेड आइकॉन के साथ) */
                    <div className="relative flex h-8 w-8 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-100 animate-ping opacity-75" />
                      <div className="relative h-8 w-8 rounded-full bg-green-600 text-white flex items-center justify-center shadow-sm">
                        <StatusIcon 
                          className={`h-4.5 w-4.5 ${
                            key === "confirmed" ? "animate-premium-float" :
                            key === "preparing" ? "animate-premium-cook" :
                            key === "ready" ? "animate-premium-ring" :
                            key === "out_for_delivery" ? "animate-premium-drive" :
                            "animate-premium-pop"
                          }`} 
                        />
                      </div>
                    </div>
                  ) : isCompleted ? (
                    /* पूरा हो चुका स्टेप (सॉलिड टिक आइकॉन) */
                    <div className="flex h-8 w-8 items-center justify-center text-green-600">
                      <CheckCircle2 className="h-6 w-6 stroke-[2.5]" />
                    </div>
                  ) : (
                    /* आने वाला स्टेप (गैर-हाइलाइटेड स्टेटस आइकॉन) */
                    <div className="flex h-8 w-8 items-center justify-center text-gray-300">
                      <StatusIcon className="h-5 w-5 stroke-[1.5]" />
                    </div>
                  )}
                  
                  {/* लेबल स्टाइल */}
                  <span className={`text-sm ${
                    isCurrent 
                      ? "font-bold text-green-600 transition-all" 
                      : isCompleted ? "font-semibold text-gray-800" : "text-gray-400"
                  }`}>
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>

          {/* 2. Desktop View Tracker (गॉर्जियस हॉरिजॉन्टल प्रोग्रेस बार) */}
          <div className="relative hidden md:block my-8 px-4 py-2">
            {/* बैकग्राउंड ग्रे लाइन */}
            <div className="absolute top-[20px] left-[10%] right-[10%] h-[3px] bg-slate-100 rounded-full z-0" />
            
            {/* लाइव प्रोग्रेस प्रीमियम ग्रेडिएंट लाइन */}
            <div 
              className="absolute top-[20px] left-[10%] h-[3px] bg-gradient-to-r from-emerald-400 via-emerald-500 to-green-600 rounded-full z-0 transition-all duration-700 ease-in-out" 
              style={{ width: idx === -1 ? "0%" : `${(idx / (STEPS.length - 1)) * 80}%` }}
            />
            
            {/* हॉरिजॉन्टल स्टेप्स */}
            <div className="relative z-10 flex justify-between">
              {STEPS.map(([key, label], i) => {
                const done = idx >= i && idx !== -1;
                const isCurrent = idx === i && o.status !== "delivered";
                const isCompleted = done && !isCurrent;

                const StatusIcon = STATUS_ICONS[key] || CheckCircle2;

                return (
                  <div key={key} className="flex flex-col items-center flex-1 text-center group">
                    {/* स्टेप आइकॉन */}
                    <div className="h-11 w-11 flex items-center justify-center relative">
                      {isCurrent ? (
                        /* वर्तमान एक्टिव स्टेप (Active Step with Pulse and Animated Status-specific Icon) */
                        <>
                          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/20 animate-ping opacity-75" />
                          <div className="relative h-10 w-10 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 text-white flex items-center justify-center shadow-[0_4px_14px_rgba(16,185,129,0.3)]">
                            <StatusIcon 
                              className={`h-5 w-5 stroke-[2] ${
                                key === "confirmed" ? "animate-premium-float" :
                                key === "preparing" ? "animate-premium-cook" :
                                key === "ready" ? "animate-premium-ring" :
                                key === "out_for_delivery" ? "animate-premium-drive" :
                                "animate-premium-pop"
                              }`} 
                            />
                          </div>
                        </>
                      ) : isCompleted ? (
                        /* पूरा हो चुका स्टेप - CheckCircle2 */
                        <div className="h-10 w-10 rounded-full bg-white border-2 border-emerald-500 text-emerald-600 flex items-center justify-center shadow-[0_2px_8px_rgba(16,185,129,0.08)] relative z-10">
                          <CheckCircle2 className="h-5 w-5 stroke-[2.5]" />
                        </div>
                      ) : (
                        /* आने वाला स्टेप (गैर-हाइलाइटेड स्टेटस विशिष्ट आइकॉन) */
                        <div className="h-10 w-10 rounded-full bg-white border-[1.5px] border-slate-200 text-slate-300 flex items-center justify-center relative z-10">
                          <StatusIcon className="h-4.5 w-4.5 stroke-[1.5]" />
                        </div>
                      )}
                    </div>
                    
                    {/* स्टेप लेबल */}
                    <span className={`mt-3.5 text-[11px] font-bold tracking-tight leading-tight max-w-[110px] transition-all duration-300 ${
                      isCurrent 
                        ? "text-emerald-600 font-extrabold scale-105" 
                        : done ? "text-slate-800" : "text-slate-400 font-medium"
                    }`}>
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* आइटम्स लिस्ट */}
      <div className="card mt-4 p-5 border border-gray-100/80 rounded-2xl shadow-sm bg-white">
        <h2 className="mb-2 font-bold text-gray-800">Items</h2>
        <ul className="divide-y text-sm">
          {o.items?.map((it: any) => (
            <li key={it.id} className="flex justify-between py-2">
              <span className="text-gray-600">{it.quantity} × {it.name}</span>
              <span className="font-medium text-gray-800">₹{it.line_total}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t pt-3 font-bold text-gray-900">
          <span>Total</span>
          <span>₹{o.grand_total}</span>
        </div>
      </div>
    </div>
  );
}