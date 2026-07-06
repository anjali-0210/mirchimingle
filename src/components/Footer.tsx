import Link from "next/link";
import Image from 'next/image';

const COLS = [
  { h: "Order", links: [["Branches", "/branches"], ["Search menu", "/search"], ["Offers", "/offers"]] },
  { h: "Services", links: [["Tiffin service", "/tiffin"], ["Bulk orders", "/bulk"], ["Support", "/support"]] },
  { h: "Account", links: [["My orders", "/orders"], ["Wallet", "/wallet"], ["Addresses", "/addresses"]] },
];

export function Footer() {
  return (
    <footer className="mt-16 bg-black text-neutral-300 border-t border-neutral-900">
      {/* Grid Layout (4-Column Desktop Layout Kept Exactly Same) */}
      <div className="container-x grid grid-cols-2 gap-y-10 gap-x-6 py-12 sm:gap-x-8 md:grid-cols-4 lg:py-16">
        
        {/* Column 1: Brand / Logo, Contacts & Social Icons */}
        <div className="col-span-2 flex flex-col items-start gap-5 md:col-span-1">
          <Link 
            href="/" 
            className="shrink-0 transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <div className="rounded-xl bg-neutral-900/40 p-1.5   backdrop-blur-sm">
              <Image 
                src="/logo-white.png" 
                alt="Mirchi Mingle Logo" 
                width={100}      
                height={100}     
                className="object-contain"
                priority
              />
            </div>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-neutral-400">
            Fresh food, daily tiffin & bulk orders from your nearest cloud kitchen.
          </p>

          {/* Clean Contact Details (Email & Phone) with Pink/Magenta Icons */}
          <div className="flex flex-col gap-2.5 text-xs text-neutral-300">
            <a href="mailto:info@mirchimingle.com" className="flex items-center gap-2 hover:text-[#FA005E] transition-colors">
              <svg className="h-4 w-4 text-[#FA005E] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <span className="truncate">info@mirchimingle.com</span>
            </a>
            <a href="tel:+917753001107" className="flex items-center gap-2 hover:text-[#FA005E] transition-colors">
              <svg className="h-4 w-4 text-[#FA005E] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              <span>+91 77530 01107</span>
            </a>
          </div>

          {/* Circular Social Icons in Magenta/White theme */}
          <div className="flex items-center gap-2.5 pt-1">
            {/* Facebook */}
            <a href="#" className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#FA005E] transition-transform hover:scale-110">
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24"><path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h3V2h-3c-2.5 0-5 1.5-5 4v2z"/></svg>
            </a>
            {/* Instagram */}
            <a href="#" className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#FA005E] transition-transform hover:scale-110">
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            {/* YouTube */}
            <a href="#" className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#FA005E] transition-transform hover:scale-110">
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.107C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.511a3.003 3.003 0 00-2.11 2.107C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.107C4.482 20.454 12 20.454 12 20.454s7.518 0 9.388-.51a3.003 3.003 0 002.11-2.108C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>

        {/* Columns 2, 3, 4: Navigation Links (Mapped dynamically as per your logic) */}
        {COLS.map((c) => (
          <nav key={c.h} aria-label={c.h} className="flex flex-col">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-neutral-100">
              {c.h}
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              {c.links.map(([label, href]) => (
                <li key={href}>
                  <Link 
                    href={href} 
                    className="transition-colors duration-200 hover:text-[#FA005E] hover:underline underline-offset-4"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Screenshot Style Solid Pink/Magenta Horizontal Divider */}
      <div className="border-t border-[#FA005E]" />

      {/* Dynamic Bottom Copyright bar */}
      <div className="py-6 bg-black">
        <div className="container-x text-center text-xs text-white font-medium">
          {new Date().getFullYear()} Mirchi Mingle | All Right Reserved
        </div>
      </div>
    </footer>
  );
}