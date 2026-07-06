import { pageMeta } from "@/lib/seo";
import { LoginClient } from "@/components/LoginClient";
import { Suspense } from "react";
export const metadata = { ...pageMeta("Login", "Sign in to Mirchi Mingle.", "/login"), robots: { index: false } };
export default function LoginPage() {
  return <Suspense fallback={null}><LoginClient /></Suspense>;
}
