import { pageMeta } from "@/lib/seo";
import { ProductDetail } from "@/components/ProductDetail";

function titleize(slug: string) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = titleize(slug);
  return pageMeta(name, `Order ${name} online from Mirchi Mingle — fresh and delivered fast.`, `/product/${slug}`);
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductDetail slug={slug} />;
}
