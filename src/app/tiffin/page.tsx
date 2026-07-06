import { pageMeta, jsonLd, SITE } from "@/lib/seo";
import { TiffinClient } from "@/components/TiffinClient";
export const metadata = pageMeta("Tiffin Subscription", "Daily home-style tiffin — weekly & monthly plans, build your own menu, pause anytime.", "/tiffin");
export default function TiffinPage() {
  const ld = { "@context": "https://schema.org", "@type": "Service", serviceType: "Tiffin subscription", provider: { "@type": "Organization", name: SITE.name } };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} /><TiffinClient /></>);
}
