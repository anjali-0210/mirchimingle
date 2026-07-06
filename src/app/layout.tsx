import "./globals.css";
import type { Metadata, Viewport } from "next";
import { SITE, jsonLd } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/BottomNav";
import { BranchGate } from "@/components/BranchGate";
import { CartBar } from "@/components/CartBar";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ["food delivery", "tiffin service", "bulk order", "cloud kitchen", "Mirchi Mingle", "online food"],
  openGraph: { type: "website", siteName: SITE.name, url: SITE.url, title: SITE.name, description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#e11b22",
  width: "device-width",
  initialScale: 1,
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE.name,
  servesCuisine: ["Indian", "Chinese", "Fast Food"],
  url: SITE.url,
  priceRange: "₹₹",
  acceptsReservations: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen pb-24 md:pb-0">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(orgLd)} />
        <Header />
        <BranchGate />
        <main>{children}</main>
        <CartBar />
        <BottomNav />
        <Footer />
      </body>
    </html>
  );
}
