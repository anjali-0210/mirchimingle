"use client";
import { useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { fetcher, mediaUrl } from "@/lib/api";
import type { Category } from "@/lib/types";

const EMOJI: [RegExp, string][] = [
  [/burger/i, "🍔"], [/momo/i, "🥟"], [/chinese|noodle|hakka/i, "🍜"],
  [/beverage|drink|juice|soda|cola/i, "🥤"], [/coffee|tea|chai/i, "☕"],
  [/snack|fries|fried/i, "🍟"], [/tiffin|thali|meal/i, "🍱"],
  [/combo/i, "🍲"], [/sandwich/i, "🥪"], [/roll|wrap/i, "🌯"],
  [/paratha|bread|naan|roti/i, "🫓"], [/pasta/i, "🍝"], [/pizza/i, "🍕"],
  [/biryani|rice/i, "🍚"], [/dessert|sweet|cake/i, "🍰"], [/ice.?cream/i, "🍦"],
  [/salad/i, "🥗"], [/indian|curry|dal|paneer/i, "🍛"], [/chicken|kebab|tikka/i, "🍗"],
];
const emojiFor = (n: string) => EMOJI.find(([re]) => re.test(n))?.[1] ?? "🍽️";

function Tile({ c, active }: { c: Category; active: boolean }) {
  const [failed, setFailed] = useState(false);
  const img = mediaUrl(c.image);
  const showImg = img && !failed;
  return (
    <Link href={`/menu/${c.slug}`} className="group flex w-16 shrink-0 flex-col items-center sm:w-24">
      <span className={`grid aspect-square w-16 place-items-center overflow-hidden rounded-2xl transition sm:w-20
        ${active ? "bg-brand-50 ring-2 ring-brand" : "bg-gray-50 group-hover:bg-brand-50"}`}>
        {showImg ? (
          // plain img (unoptimized) so external storage URLs work in dev; degrade to emoji on error
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={c.name} loading="lazy" onError={() => setFailed(true)}
            className="h-full w-full rounded-2xl object-cover" />
        ) : (
          <span className="text-3xl sm:text-4xl" role="img" aria-label={c.name}>{emojiFor(c.name)}</span>
        )}
      </span>
      <span className={`mt-2 text-center text-[11px] font-semibold leading-tight sm:text-xs ${active ? "text-brand" : "text-gray-800"}`}>{c.name}</span>
      <span className={`mt-1 h-0.5 w-6 rounded-full transition ${active ? "bg-brand" : "bg-transparent group-hover:bg-brand"}`} />
    </Link>
  );
}

export function CategoryRail({ activeSlug }: { activeSlug?: string }) {
  const { data } = useSWR<Category[]>("/categories", fetcher);
  if (!data?.length) return null;
  return (
    <section className="container-x mt-5" aria-label="Food categories">
      <div className="no-scrollbar flex gap-4 overflow-x-auto pb-1 sm:gap-6">
        {data.map((c) => <Tile key={c.id} c={c} active={activeSlug === c.slug} />)}
      </div>
    </section>
  );
}

