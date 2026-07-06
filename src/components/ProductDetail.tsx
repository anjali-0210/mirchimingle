"use client";
import { useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { Clock } from "lucide-react";
import { fetcher, mediaUrl } from "@/lib/api";
import { useBranch } from "@/store/branch";
import { useCart } from "@/store/cart";
import { useMounted } from "@/lib/useMounted";
import { useSelection } from "@/lib/useSelection";
import { FoodDot } from "./FoodDot";
import { ProductOptions } from "./ProductOptions";
import { ProductCard } from "./ProductCard";
import { isCustomizable, type Product } from "@/lib/types";

export function ProductDetail({ slug }: { slug: string }) {
  const mounted = useMounted();
  const { branch, openPicker } = useBranch();
  const { data } = useSWR<Product[]>(branch ? `/branches/${branch.id}/menu` : null, fetcher);

  if (mounted && !branch)
    return <div className="container-x py-10 text-center"><button onClick={openPicker} className="btn-brand">Select a branch</button></div>;
  if (!data) return <div className="container-x py-10 text-gray-400">Loading…</div>;

  const product = data.find((p) => p.slug === slug);
  if (!product) return <div className="container-x py-10 text-center text-gray-500">Item not found at this branch.</div>;

  return <ProductDetailInner product={product} data={data} branchId={branch!.id} branchSlug={branch!.slug} branchName={branch!.name} />;
}

function ProductDetailInner({ product, data, branchId, branchSlug, branchName }: {
  product: Product; data: Product[]; branchId: number; branchSlug: string; branchName: string;
}) {
  const add = useCart((s) => s.add);
  const { variant, setVariant, addons, toggleAddon, price } = useSelection(product);

  // gallery = main image + gallery images
  const gallery = [product.image, ...(product.images ?? []).map((i) => i.path)].filter(Boolean) as string[];
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);
  const mainUrl = mediaUrl(gallery[active]);
  const custom = isCustomizable(product);

  // 1. सबसे पहले सेम कैटेगरी के प्रोडक्ट्स फ़िल्टर करें (करंट प्रोडक्ट को छोड़कर)
  const sameCategoryProducts = data.filter((p) => p.category?.id === product.category?.id && p.id !== product.id);

  // 2. यदि सेम कैटेगरी में 6 से कम आइटम्स हैं, तो बची हुई जगह को मेनू के अन्य आइटम्स से भरें
  let related = [...sameCategoryProducts];
  if (related.length < 6) {
    const fallbackProducts = data.filter(
      (p) => p.id !== product.id && !related.some((r) => r.id === p.id)
    );
    related = [...related, ...fallbackProducts].slice(0, 6);
  } else {
    related = related.slice(0, 6);
  }

  return (
    <div className="container-x py-5">
      <nav className="mb-3 text-xs text-gray-400">
        <Link href="/" className="hover:text-brand">Home</Link> ›{" "}
        <Link href={`/branches/${branchSlug}`} className="hover:text-brand">{branchName}</Link> ›{" "}
        <span className="text-gray-600">{product.name}</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-2">
        {/* gallery */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-brand-50">
            {mainUrl && !failed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={mainUrl} alt={product.name} onError={() => setFailed(true)} className="h-full w-full object-cover" />
            ) : <span className="grid h-full w-full place-items-center text-6xl">🍽️</span>}
          </div>
          {gallery.length > 1 && (
            <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
              {gallery.map((g, i) => (
                <button key={i} onClick={() => { setActive(i); setFailed(false); }}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 ${i === active ? "border-brand" : "border-transparent"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mediaUrl(g)} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* info + options */}
        <div>
          <div className="mb-2 flex items-center gap-2">
            <FoodDot type={product.food_type} />
            {product.preparation_time && (
              <span className="flex items-center gap-1 text-sm text-gray-500"><Clock className="h-4 w-4" />{product.preparation_time} min</span>
            )}
          </div>
          <h1 className="text-2xl font-extrabold">{product.name}</h1>
          {product.description && <p className="mt-2 text-gray-600">{product.description}</p>}

          <div className="mt-4 flex items-center gap-2">
            <span className="text-2xl font-bold">₹{product.effective_price ?? product.price}</span>
            {product.discount > 0 && (
              <>
                <span className="text-gray-400 line-through">₹{product.price}</span>
                <span className="rounded-md bg-brand px-2 py-0.5 text-xs font-bold text-white">{Math.round(product.discount)}% OFF</span>
              </>
            )}
          </div>

          {custom && (
            <div className="mt-5 rounded-2xl border border-gray-100 p-4">
              <ProductOptions product={product} variant={variant} setVariant={setVariant} addons={addons} toggleAddon={toggleAddon} />
            </div>
          )}

          <button className="btn-brand mt-6 w-full sm:w-auto" onClick={() => add(branchId, product, { variant, addons })}>
            Add to cart · ₹{price.toFixed(0)}
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="section-title mb-3">You may also like</h2>
          {/* 
            यहाँ md:grid और md:grid-cols-6 का उपयोग किया गया है। 
            यह मोबाइल पर horizontal scroll रहेगा, लेकिन डेस्कटॉप पर साफ़ ग्रिड लेआउट में पूरे 6 आइटम्स दिखाएगा।
          */}
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1 md:grid md:grid-cols-6 md:gap-4 md:overflow-visible">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}