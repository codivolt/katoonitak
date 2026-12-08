"use client";

import Link from "next/link";
import { useRef } from "react";

import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/lib/types";

export function CollectionCarousel({
  products,
  href,
  emptyTitle,
}: {
  products: Product[];
  href: string;
  emptyTitle: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);

  const nudge = (delta: number) => {
    railRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  if (products.length === 0) {
    return (
      <div className="flex min-h-[16rem] flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-white/15 bg-ink-800/40 p-8 text-center">
        <span aria-hidden className="font-display text-3xl text-brand-400/40">
          ✦
        </span>
        <p className="text-sm font-bold text-white">{emptyTitle}</p>
        <p className="max-w-xs text-xs leading-6 text-stone-500">
          این کالکشن در حال چیده‌شدن است؛ به‌زودی محصولات تازه همین‌جا نمایش داده
          می‌شوند.
        </p>
        <Link
          href={href}
          className="text-xs font-bold text-brand-300 underline-offset-4 hover:underline"
        >
          مشاهده فروشگاه ←
        </Link>
      </div>
    );
  }

  return (
    <div className="relative min-w-0">
      <div className="mb-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => nudge(340)}
          aria-label="محصول قبلی"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-stone-500 transition hover:border-brand-400/60 hover:text-white"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M9 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => nudge(-340)}
          aria-label="محصول بعدی"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-stone-500 transition hover:border-brand-400/60 hover:text-white"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M15 6l-6 6 6 6"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div
        ref={railRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[14.5rem] shrink-0 snap-start sm:w-[16rem]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
