import { HeroCarousel } from "@/components/HeroCarousel";
import { CategoryRail } from "@/components/CategoryRail";
import { OfferBanners } from "@/components/OfferBanners";
import { HomeFeed } from "@/components/HomeFeed";
import { SITE, jsonLd } from "@/lib/seo";

export default function HomePage() {
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/search?q={query}`,
      "query-input": "required name=query",
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(websiteLd)} />
      <HeroCarousel />
      <CategoryRail />
      <HomeFeed />
      <OfferBanners />

      {/* SEO content block */}
      <section className="container-x relative mt-12 overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all sm:p-8 md:p-10">
      {/* Decorative Subtle Background Glow (Makes it look premium) */}
      <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-[#FA005E]/5 blur-3xl pointer-events-none" />
      
      {/* Left accent border with title */}
      <div className="relative border-l-4 border-[#FA005E] pl-4 sm:pl-5">
        <h2 className="text-xl font-black tracking-tight text-gray-900 sm:text-2xl">
          Order food online from Mirchi Mingle
        </h2>
      </div>

      {/* Styled Paragraph (Word-for-word identical to your original content) */}
      <p className="relative mt-4 text-sm leading-relaxed text-gray-600 sm:text-base sm:leading-loose">
        Mirchi Mingle delivers freshly prepared burgers, momos, Chinese, snacks and beverages from
        cloud kitchens near you. Choose your branch, browse the live menu, and get your order with
        real-time tracking. Prefer home-style meals? Subscribe to our daily{" "}
        <strong className="font-extrabold text-[#FA005E] underline decoration-[#FA005E]/20 decoration-2 underline-offset-4">
          tiffin service
        </strong>{" "}
        with weekly or monthly plans and build your own menu. Planning an event? Our{" "}
        <strong className="font-extrabold text-[#FA005E] underline decoration-[#FA005E]/20 decoration-2 underline-offset-4">
          bulk order
        </strong>{" "}
        desk handles corporate, party and wedding catering with transparent, live pricing.
      </p>
    </section>
    </>
  );
}
