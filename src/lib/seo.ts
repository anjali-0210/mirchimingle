import type { Metadata } from "next";

export const SITE = {
  name: "Mirchi Mingle",
  tagline: "Fresh food, tiffin & bulk orders — delivered fast",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  description:
    "Order burgers, momos, Chinese, beverages and daily tiffin from your nearest Mirchi Mingle cloud kitchen. Fast delivery, live tracking, bulk & corporate orders.",
};

export function pageMeta(title: string, description?: string, path = ""): Metadata {
  const url = `${SITE.url}${path}`;
  const desc = description || SITE.description;
  return {
    title,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} · ${SITE.name}`,
      description: desc,
      url,
      siteName: SITE.name,
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description: desc },
  };
}

export function jsonLd(obj: Record<string, any>) {
  return { __html: JSON.stringify(obj) };
}
