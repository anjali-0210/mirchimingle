import { pageMeta } from "@/lib/seo";
import { MenuCategory } from "@/components/MenuCategory";

function titleize(slug: string) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = titleize(slug);
  return pageMeta(`${name} — Menu`, `Order ${name} online from Mirchi Mingle, delivered fresh from your nearest branch.`, `/menu/${slug}`);
}

export default async function MenuCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <MenuCategory slug={slug} />;
}
