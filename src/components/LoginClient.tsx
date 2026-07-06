"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { post } from "@/lib/api";
import { useAuth } from "@/store/auth";

export function LoginClient() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/";
  const { setAuth } = useAuth();
  const [step, setStep] = useState<"id" | "otp">("id");
  const [identifier, setIdentifier] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function requestOtp() {
    setError(""); setLoading(true);
    try { await post("/auth/otp/request", { identifier }); setStep("otp"); }
    catch (e: any) { setError(e.message); } finally { setLoading(false); }
  }
  async function verify() {
    setError(""); setLoading(true);
    try {
      const res = await post("/auth/otp/verify", { identifier, code });
      setAuth(res.token, res.user);
      router.push(next);
    } catch (e: any) { setError(e.message); } finally { setLoading(false); }
  }

  return (
    <div className="container-x flex max-w-sm flex-col py-12">
      <h1 className="mb-1 text-2xl font-extrabold">{step === "id" ? "Login or sign up" : "Verify OTP"}</h1>
      <p className="mb-6 text-sm text-gray-500">
        {step === "id" ? "We’ll send a one-time code." : `Code sent to ${identifier}. (Dev OTP: 123456)`}
      </p>
      <div className="card space-y-4 p-6">
        {step === "id" ? (
          <>
            <input className="input" value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder="Phone or email" />
            <button className="btn-brand w-full" onClick={requestOtp} disabled={loading || !identifier}>Send OTP</button>
          </>
        ) : (
          <>
            <input className="input tracking-[0.4em]" value={code} onChange={(e) => setCode(e.target.value)} placeholder="______" maxLength={6} />
            <button className="btn-brand w-full" onClick={verify} disabled={loading || code.length < 4}>Verify & continue</button>
            <button className="text-sm text-gray-500" onClick={() => setStep("id")}>← Change number</button>
          </>
        )}
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    </div>
  );
}
