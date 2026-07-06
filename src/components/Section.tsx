import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Section({
  title, subtitle, href, children, scroll = true,
}: { title: string; subtitle?: string; href?: string; children: React.ReactNode; scroll?: boolean }) {
  return (
    <section className="container-x mt-6">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
        {href && (
          <Link href={href} className="flex items-center text-sm font-semibold text-brand">
            See all <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>
      {scroll ? (
        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">{children}</div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">{children}</div>
      )}
    </section>
  );
}
