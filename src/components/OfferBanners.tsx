import Link from "next/link";

const OFFERS = [
  // 1. Spicy Red-600 to Crimson Red Gradient
  { 
    title: "50% OFF", 
    sub: "First order · code WELCOME50", 
    href: "/offers", 
    bg: "bg-gradient-to-br from-red-600 to-rose-500 text-white shadow-xl shadow-red-600/20" 
  },
  // 2. Fresh Green-600 to Emerald Green Gradient (Fresh Delivery Look)
  { 
    title: "Free Delivery", 
    sub: "On orders above ₹299", 
    href: "/offers", 
    bg: "bg-gradient-to-br from-green-600 to-emerald-500 text-white shadow-xl shadow-green-600/20" 
  },
  // 3. Warm Red-600 to Fiery Orange-Red Gradient
  { 
    title: "Tiffin @ ₹99/day", 
    sub: "Weekly plans", 
    href: "/tiffin", 
    bg: "bg-gradient-to-br from-red-600 to-orange-500 text-white shadow-xl shadow-red-600/20" 
  },
  // 4. Clean Green-600 to Bright Teal-Green Gradient
  { 
    title: "Refer & Earn ₹100", 
    sub: "Invite friends", 
    href: "/profile", 
    bg: "bg-gradient-to-br from-green-600 to-teal-500 text-white shadow-xl shadow-green-600/20" 
  },
];

// हर कार्ड के लिए विषय-विशिष्ट प्रीमियम आइकॉन हेल्पर
function getCardIcon(index: number) {
  switch (index) {
    case 0: // Discount Tag Icon
      return (
        <svg className="h-10 w-10 text-white/20 transition-all duration-300 group-hover:scale-110 group-hover:text-white/35" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 7h.01M6 20l6.5-6.5A2.5 2.5 0 0012 10a2.5 2.5 0 00-3.5 0L2 16.5V20h4z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 12l2 2m0 0l-2 2m2-2h-8" />
        </svg>
      );
    case 1: // Fast Shipping Icon
      return (
        <svg className="h-10 w-10 text-white/20 transition-all duration-300 group-hover:scale-110 group-hover:text-white/35" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 13l4 4L19 7" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      );
    case 2: // Hot Serving Tray/Food Meal Icon
      return (
        <svg className="h-10 w-10 text-white/20 transition-all duration-300 group-hover:scale-110 group-hover:text-white/35" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
        </svg>
      );
    case 3: // Gift Box/Sharing Icon
      return (
        <svg className="h-10 w-10 text-white/20 transition-all duration-300 group-hover:scale-110 group-hover:text-white/35" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V6a2 2 0 10-2 2h2zm0 0H4v13a1 1 0 001 1h14a1 1 0 001-1V8h-8z" />
        </svg>
      );
    default:
      return null;
  }
}

export function OfferBanners() {
  return (
    <section className="container-x mt-8 overflow-visible">
      {/* Title */}
      <h2 className="section-title mb-4 text-xl font-extrabold tracking-tight text-gray-900">
        Offers for you
      </h2>

      {/* Horizontal Scroller Container */}
      <div className="no-scrollbar flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth overflow-visible">
        {OFFERS.map((o, idx) => (
          <Link 
            key={o.title} 
            href={o.href}
            // 3D rotations, transitions, scale और shadow प्रभाव यहाँ जोड़े गए हैं
            className={`group relative flex h-40 w-[250px] shrink-0 flex-col justify-between rounded-2xl p-5 border border-white/10 transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.03] hover:-rotate-1 hover:shadow-2xl hover:shadow-neutral-950/15 active:scale-95 snap-start ${o.bg}`}
          >
            {/* 3D Glossy Light Reflection Effect on Hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

            {/* Glossy Top Edge Highlight Line */}
            <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-t-2xl" />

            {/* Header section containing Title & dynamic illustrative vector icon */}
            <div className="flex items-start justify-between">
              <span className="text-2xl font-black tracking-tight leading-none drop-shadow-sm">
                {o.title}
              </span>
              {getCardIcon(idx)}
            </div>

            {/* Subtext and glassmorphic button with floating effect */}
            <div className="flex items-end justify-between gap-2 z-10">
              <span className="text-xs font-semibold tracking-wide opacity-95 leading-relaxed pr-2 drop-shadow-sm">
                {o.sub}
              </span>

              {/* Glowing Interactive Arrow */}
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/15 text-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-white group-hover:text-neutral-900 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.6)]">
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}