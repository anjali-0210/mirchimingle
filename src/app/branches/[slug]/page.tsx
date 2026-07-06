import { notFound } from "next/navigation";
import { apiServer } from "@/lib/api";
import { pageMeta, SITE, jsonLd } from "@/lib/seo";
import type { Branch, Product } from "@/lib/types";
import { BranchMenu } from "@/components/BranchMenu";

async function resolveBranch(slug: string) {
  const branches = await apiServer<Branch[]>("/branches", []);
  return branches.find((b) => b.slug === slug) || null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const branch = await resolveBranch(slug);
  if (!branch) return pageMeta("Branch");
  return pageMeta(`${branch.name} — Menu`, `Order online from Mirchi Mingle ${branch.name}. Fresh food delivered fast.`, `/branches/${slug}`);
}

export default async function BranchMenuPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const branch = await resolveBranch(slug);
  if (!branch) notFound();
  const menu = await apiServer<Product[]>(`/branches/${branch.id}/menu`, []);

  const menuLd = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${branch.name} Menu`,
    url: `${SITE.url}/branches/${slug}`,
    hasMenuSection: {
      "@type": "MenuSection",
      hasMenuItem: menu.slice(0, 30).map((p) => ({
        "@type": "MenuItem", name: p.name,
        offers: { "@type": "Offer", price: p.effective_price ?? p.price, priceCurrency: "INR" },
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(menuLd)} />
      <BranchMenu branch={branch} menu={menu} />
    </>
  );
}
