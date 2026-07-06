import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";
import { apiServer } from "@/lib/api";
import type { Branch } from "@/lib/types";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const branches = await apiServer<Branch[]>("/branches", []);
  const now = new Date();
  const stat = ["", "/branches", "/tiffin", "/bulk", "/offers", "/support"].map((p) => ({
    url: `${SITE.url}${p}`, lastModified: now,
    changeFrequency: "daily" as const, priority: p === "" ? 1 : 0.7,
  }));
  const dyn = branches.map((b) => ({
    url: `${SITE.url}/branches/${b.slug}`, lastModified: now,
    changeFrequency: "daily" as const, priority: 0.8,
  }));
  return [...stat, ...dyn];
}
