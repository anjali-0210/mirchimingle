export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://yourwebapps.in/api";

function token(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("mm_token");
}

/** Client-side fetch with bearer auth. */
export async function api<T = any>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token() ? { Authorization: `Bearer ${token()}` } : {}),
      ...(options.headers || {}),
    },
    cache: "no-store",
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const get = <T = any>(p: string) => api<T>(p);
export const post = <T = any>(p: string, body: any) =>
  api<T>(p, { method: "POST", body: JSON.stringify(body) });
export const put = <T = any>(p: string, body: any) =>
  api<T>(p, { method: "PUT", body: JSON.stringify(body) });
export const del = <T = any>(p: string) => api<T>(p, { method: "DELETE" });
export const fetcher = (p: string) => get(p);

/** Server-side fetch used by RSC for SEO. Never throws — returns fallback. */
export async function apiServer<T = any>(
  path: string,
  fallback: T,
  revalidate = 60
): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate },
    });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

/** Build a full URL for API-stored media (e.g. "products/x.png" -> "<origin>/storage/products/x.png"). */
export function mediaUrl(path?: string | null): string | undefined {
  if (!path) return undefined;
  if (/^https?:\/\//.test(path)) return path;
  const origin = API_BASE.replace(/\/api\/?$/, "");
  return path.startsWith("/") ? `${origin}${path}` : `${origin}/storage/${path}`;
}
