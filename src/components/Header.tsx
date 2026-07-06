"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { MapPin, Search, ShoppingCart, User, ChevronDown, X } from "lucide-react";
import { useBranch } from "@/store/branch";
import { useCart } from "@/store/cart";
import { useMounted } from "@/lib/useMounted";
import Image from 'next/image';

export function Header() {
  const { branch, openPicker } = useBranch();
  const count = useCart((s) => s.count());
  const mounted = useMounted();
  
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");

  // URL से क्वेरी लोड करने के लिए
  useEffect(() => {
    if (pathname === "/search") {
      const q = searchParams.get("q") || "";
      setSearchQuery(q);
    }
  }, [pathname, searchParams]);

  // जब इनपुट बॉक्स में टाइप करें, तो URL लाइव अपडेट हो
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    
    const params = new URLSearchParams(searchParams.toString());
    if (val.trim()) {
      params.set("q", val.trim());
    } else {
      params.delete("q");
    }
    // URL अपडेट करें बिना पेज रीलोड किए
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // एंटर करने या सर्च आइकॉन पर क्लिक करने पर SWR/API को ट्रिगर करने के लिए नेविगेशन
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/search");
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100/80 shadow-[0_2px_12px_-3px_rgba(0,0,0,0.04)] transition-all">
      <div className="container-x py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Left Group: Logo & Location */}
          <div className="flex items-center min-w-0 flex-1 md:flex-initial">
            {/* Logo container */}
            <Link href="/" className="shrink-0 transition-transform duration-200 hover:scale-105 active:scale-95">
              <Image 
                src="/logo.png" 
                alt="Mirchi Mingle Logo" 
                width={64}      
                height={64}     
                className="object-contain"
                priority
              />
            </Link>

            {/* Premium Location Button */}
            <button 
              onClick={openPicker}
              className="ml-3 md:ml-5 flex min-w-0 items-center gap-2 rounded-full bg-gray-50/80 border border-gray-200/50 px-3.5 py-1.5 text-left hover:bg-gray-100 hover:border-gray-300 transition-all duration-200 shadow-sm group"
            >
              <div className="p-1 bg-brand/10 rounded-full text-brand group-hover:scale-110 transition-transform duration-200">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
              </div>
              <span className="min-w-0">
                <span className="block text-[9px] font-extrabold uppercase tracking-widest text-gray-400/90 leading-none mb-0.5">Delivering from</span>
                <span className="flex items-center gap-0.5 truncate text-xs sm:text-sm font-bold text-gray-800">
                  {mounted && branch ? branch.name : "Select branch"}
                  <ChevronDown className="h-3.5 w-3.5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </span>
              </span>
            </button>
          </div>

          {/* Right Group: Navigation Icons (Search, Profile, Cart) */}
          <div className="flex items-center gap-1 shrink-0">
            {/* Search view display logic */}
            {pathname === "/search" ? (
              <div className="w-[180px] xs:w-[220px] sm:w-[320px] md:w-[360px] bg-white border border-gray-200 rounded-full py-1.5 pl-3.5 pr-2 shadow-sm flex items-center gap-2 animate-in fade-in zoom-in-95 duration-150">
                <form onSubmit={handleSearchSubmit} className="flex-1 flex items-center gap-2">
                  <button type="submit" className="p-1 rounded-full text-brand shrink-0" title="Search">
                    <Search className="h-4 w-4" />
                  </button>
                  <input
                    type="text"
                    placeholder="Search “burger”, “momos”..."
                    value={searchQuery}
                    onChange={handleInputChange}
                    className="w-full bg-transparent text-xs sm:text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
                    autoFocus
                  />
                </form>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    router.push("/");
                  }}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors shrink-0"
                  aria-label="Close search"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link 
                href="/search" 
                aria-label="Search" 
                className="rounded-full p-2 text-gray-600 hover:bg-rose-50 hover:text-brand transition-all duration-200"
              >
                <Search className="h-5.5 w-5.5" />
              </Link>
            )}
            
            {/* Profile Icon */}
            <Link 
              href="/profile" 
              aria-label="Account" 
              className={`rounded-full p-2 text-gray-600 hover:bg-rose-50 hover:text-brand transition-all duration-200 ${pathname === "/search" ? "hidden sm:inline-flex" : ""}`}
            >
              <User className="h-5.5 w-5.5" />
            </Link>
            
            {/* Cart Icon */}
            <Link 
              href="/cart" 
              aria-label="Cart" 
              className="relative rounded-full p-2 text-gray-600 hover:bg-rose-50 hover:text-brand transition-all duration-200 group"
            >
              <ShoppingCart className="h-5.5 w-5.5 group-hover:scale-105 transition-transform" />
              {mounted && count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4.5 min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white ring-2 ring-white shadow-sm">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}