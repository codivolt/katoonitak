import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { CollectionCarousel } from "@/components/home/collection-carousel";
import { Marquee } from "@/components/home/marquee";
import { buttonStyles } from "@/components/ui/button";
import { getBrands, getCategories, getProducts } from "@/lib/api/catalog";
import { formatNumber } from "@/lib/format";
import { SITE } from "@/lib/site";
import type { Product } from "@/lib/types";

export const metadata: Metadata = {
  title: { absolute: SITE.tagline },
  description: SITE.description,
  alternates: { canonical: "/" },
};

const TRUST = [
  "پرداخت امن بانکی",
  "ارسال ۲۴ تا ۷۲ ساعته",
  "۷ روز ضمانت بازگشت",
];

const COLLECTIONS = [
  {
    key: "sneakers",
    number: "۰۱",
    en: "SNEAKERS",
    title: "جدیدترین کتونی‌ها",
    caption: "کتونی‌های تازه",
    sub: "از رانینگ روزمره تا اسنیکر کلکسیونی",
    image: "/collections/sneakers.jpg",
    href: `/products?q=${encodeURIComponent("کتونی")}`,
    words: ["کتونی", "کفش", "اسنیکر", "sneaker", "shoe"],
    emptyTitle: "کتونی‌های تازه در راه‌اند",
  },
  {
    key: "hoodies",
    number: "۰۲",
    en: "HOODIES",
    title: "جدیدترین هودی‌ها",
    caption: "هودی و سویشرت",
    sub: "پارچهٔ گرم، برش آزاد و رنگ‌های خنثی",
    image: "/collections/hoodies.jpg",
    href: `/products?q=${encodeURIComponent("هودی")}`,
    words: ["هودی", "سویشرت", "hoodie", "sweatshirt"],
    emptyTitle: "هودی‌های تازه در راه‌اند",
  },
  {
    key: "pants",
    number: "۰۳",
    en: "PANTS",
    title: "جدیدترین شلوارها",
    caption: "شلوار و کارگو",
    sub: "فرم‌های راحت برای استایل روزمره",
    image: "/collections/pants.jpg",
    href: `/products?q=${encodeURIComponent("شلوار")}`,
    words: ["شلوار", "کارگو", "pants", "jeans", "cargo", "trouser"],
    emptyTitle: "شلوارهای تازه در راه‌اند",
  },
];

const REASONS = [
  {
    title: "کالکشن دست‌چین",
    text: "هر فصل فقط مدل‌هایی را می‌آوریم که خودمان می‌پوشیم؛ نه انبار پر، نه انتخاب سخت.",
  },
  {
    title: "سایز دقیق، بدون ریسک",
    text: "راهنمای سایز هر محصول با اندازه‌های واقعی و امکان تعویض سایز در ۷ روز.",
  },
  {
    title: "پرداخت امن",
    text: "پرداخت از طریق درگاه معتبر بانکی با رمز پویا؛ اطلاعات کارت شما نزد ما ذخیره نمی‌شود.",
  },
  {
    title: "ارسال و بسته‌بندی",
    text: "سفارش‌ها در بسته‌بندی محافظ ارسال می‌شوند و کد رهگیری همان روز برایت پیام می‌شود.",
  },
];

const matches = (product: Product, words: string[]) => {
  const haystack = `${product.name} ${product.category?.name ?? ""}`.toLowerCase();
  return words.some((word) => haystack.includes(word.toLowerCase()));
};

export default async function HomePage() {
  const [products, categories, brands] = await Promise.all([
    getProducts({ limit: 48 }),
    getCategories(8),
    getBrands(10),
  ]);

  const collections = COLLECTIONS.map((collection) => ({
    ...collection,
    items: products.data
      .filter((product) => matches(product, collection.words))
      .slice(0, 12),
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE.name,
        url: SITE.url,
        inLanguage: "fa-IR",
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE.url}/products?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Store",
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        telephone: SITE.phone,
        address: {
          "@type": "PostalAddress",
          addressCountry: "IR",
          streetAddress: SITE.address,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* هیرو */}
      <section className="relative overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-25" />
        <div className="splash-field pointer-events-none absolute inset-0 opacity-90" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-white/15 to-transparent" />

        <div className="container-page relative grid items-center gap-12 py-12 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-500/10 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-brand-300">
              <span className="h-1.5 w-1.5 rounded-full bg-splash-yellow" />
              کالکشن جدید · پاییز و زمستان
            </span>

            <h1 className="font-display mt-7 text-[2.6rem] leading-[1.3] text-white sm:text-6xl sm:leading-[1.2] xl:text-[4.25rem]">
              استایلی که
              <span className="relative mx-2 inline-block text-brand-400">
                امضای توست
                <svg
                  aria-hidden
                  className="absolute -bottom-1 start-0 w-full"
                  height="10"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7c38-5 82-5 122-2 28 2 48 2 74-2"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-8 text-stone-500 sm:text-base">
              کتونی، هودی، شلوار و تیشرت — انتخاب‌شده برای استایل‌های تمیز. سایز
              درست، جنس اصل، پرداخت امن و ارسال سریع تا درِ خونه.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className={buttonStyles({
                  size: "lg",
                  className: "rounded-full px-7",
                })}
              >
                خرید کالکشن
                <span aria-hidden>←</span>
              </Link>
              <Link
                href="/categories"
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                  className: "rounded-full px-7",
                })}
              >
                دسته‌بندی‌ها
              </Link>
            </div>

            <ul className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6">
              {TRUST.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[11px] font-semibold text-stone-500"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M5 12.5l4.2 4.2L19 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* تصویر هیرو */}
          <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2.6rem] border border-brand-400/20" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-ink-800 shadow-2xl shadow-black/70">
              <Image
                src="/collections/hero-sneaker.jpg"
                alt="کتونی تازهٔ کتونی تک روی سکو"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent" />

              <span className="absolute start-4 top-4 -rotate-6 rounded-full border border-white/15 bg-ink-950/70 px-3 py-1.5 text-[9px] font-bold tracking-[0.25em] text-brand-300 backdrop-blur">
                NEW SEASON
              </span>

              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] tracking-[0.3em] text-stone-500">
                    KATOONI TAK
                  </p>
                  <p className="font-display mt-1 text-xl text-white">
                    کتونی‌های تازه
                  </p>
                </div>
                <Link
                  href={`/products?q=${encodeURIComponent("کتونی")}`}
                  aria-label="مشاهده کتونی‌ها"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500 text-ink-950 transition hover:bg-brand-400"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M19 12H5m0 0 6-6m-6 6 6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="absolute -start-4 top-1/3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-ink-900/90 p-3 shadow-xl shadow-black/60 backdrop-blur sm:flex">
              <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full ring-1 ring-white/15">
                <Image
                  src="/katoonitak-logo.jpg"
                  alt=""
                  width={72}
                  height={72}
                  className="h-full w-full object-cover"
                />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] font-bold text-white">ضمانت اصالت</p>
                <p className="mt-0.5 text-[9px] text-stone-500">ORIGINAL GUARANTEE</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* کروسل کالکشن‌ها */}
      {collections.map((collection) => (
        <section key={collection.key} className="container-page mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <span
                aria-hidden
                className="font-display text-5xl leading-none text-white/[0.12] sm:text-6xl"
              >
                {collection.number}
              </span>
              <div>
                <p className="text-[10px] tracking-[0.32em] text-brand-300">
                  {collection.en}
                </p>
                <h2 className="font-display mt-1 text-2xl text-white sm:text-3xl">
                  {collection.title}
                </h2>
              </div>
            </div>
            <Link
              href={collection.href}
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-stone-500 transition hover:border-brand-400/50 hover:text-white"
            >
              مشاهده همه
              <span aria-hidden className="transition group-hover:-translate-x-1">
                ←
              </span>
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-[0.8fr_2.2fr]">
            <Link
              href={collection.href}
              className="group relative min-h-[14rem] overflow-hidden rounded-3xl border border-white/10 lg:min-h-full"
            >
              <Image
                src={collection.image}
                alt={collection.caption}
                fill
                sizes="(max-width: 1024px) 100vw, 28vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <p className="font-display text-lg text-white">
                  {collection.caption}
                </p>
                <p className="mt-1 text-[11px] leading-5 text-stone-500">
                  {collection.sub}
                </p>
              </div>
            </Link>

            <CollectionCarousel
              products={collection.items}
              href={collection.href}
              emptyTitle={collection.emptyTitle}
            />
          </div>
        </section>
      ))}

      {/* دسته‌بندی‌ها */}
      {categories.length > 0 ? (
        <section className="container-page mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] tracking-[0.32em] text-brand-300">
                CATEGORIES
              </p>
              <h2 className="font-display mt-1 text-2xl text-white sm:text-3xl">
                از کجا شروع می‌کنی؟
              </h2>
            </div>
            <Link
              href="/categories"
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-stone-500 transition hover:border-brand-400/50 hover:text-white"
            >
              همه دسته‌بندی‌ها
              <span aria-hidden className="transition group-hover:-translate-x-1">
                ←
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800 p-5 transition hover:-translate-y-0.5 hover:border-brand-400/40"
              >
                <span className="font-display text-xs text-brand-400/70">
                  {formatNumber(index + 1).padStart(2, "۰")}
                </span>
                <p className="mt-6 line-clamp-1 text-sm font-bold text-stone-800">
                  {category.name}
                </p>
                <p className="mt-1 line-clamp-2 min-h-8 text-xs leading-5 text-stone-500">
                  {category.description ?? "مشاهده محصولات این دسته"}
                </p>
                <span
                  aria-hidden
                  className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-300 opacity-0 transition group-hover:opacity-100"
                >
                  مشاهده ←
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* چرا کتونی تک */}
      <section className="container-page mt-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-[10px] tracking-[0.35em] text-brand-300">
              WHY KATOONI TAK
            </p>
            <h2 className="font-display mt-3 text-3xl leading-[1.35] text-white sm:text-4xl">
              فروشگاهی که
              <span className="block text-brand-400">جزئیات را جدی می‌گیرد</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-stone-500">
              کتونی تک از یک جمع کوچک عاشق استایل و کیفیت شروع شد؛ با کالکشن
              دست‌چین، سایزبندی کامل و قیمتی منصفانه برای یک خرید مطمئن. هر سفارش
              قبل از ارسال بررسی می‌شود و با کد رهگیری به دستت می‌رسد.
            </p>
            <Link
              href="/products"
              className={buttonStyles({
                size: "md",
                className: "mt-7 rounded-full px-6",
              })}
            >
              شروع خرید
              <span aria-hidden>←</span>
            </Link>
          </div>

          <ol className="divide-y divide-white/10 border-y border-white/10">
            {REASONS.map((reason, index) => (
              <li
                key={reason.title}
                className="group flex items-start gap-5 py-5 transition hover:bg-white/[0.03]"
              >
                <span className="font-display w-10 shrink-0 text-2xl text-white/20 transition group-hover:text-brand-400">
                  {formatNumber(index + 1).padStart(2, "۰")}
                </span>
                <div>
                  <p className="text-sm font-bold text-white">{reason.title}</p>
                  <p className="mt-1.5 text-xs leading-6 text-stone-500">
                    {reason.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* برندها */}
      {brands.length > 0 ? (
        <section className="container-page mt-16">
          <div className="flex flex-wrap items-center gap-3 rounded-3xl border border-white/10 bg-ink-800/60 p-6">
            <span className="me-2 text-[11px] font-bold tracking-wide text-stone-500">
              برندهای موجود:
            </span>
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/products?brand=${brand.slug}`}
                className="rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-stone-500 transition hover:border-brand-400/50 hover:bg-brand-500/10 hover:text-brand-300"
              >
                {brand.name}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* دعوت به عضویت */}
      <section className="container-page mt-20">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900 p-8 sm:p-14">
          <div className="splash-field pointer-events-none absolute inset-0 opacity-90" />
          <div className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="relative max-w-xl">
            <p className="text-[10px] tracking-[0.35em] text-brand-300">
              MEMBERS
            </p>
            <h2 className="font-display mt-3 text-3xl leading-[1.3] text-white sm:text-4xl">
              عضو خانوادهٔ کتونی تک شو
            </h2>
            <p className="mt-3 text-sm leading-7 text-stone-500">
              سفارش‌ها را پیگیری کن، آدرس‌ها را ذخیره کن و کالکشن‌های تازه را
              زودتر از بقیه ببین.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/login"
                className={buttonStyles({
                  size: "lg",
                  className: "rounded-full px-7",
                })}
              >
                ورود به حساب
              </Link>
              <Link
                href="/products"
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                  className: "rounded-full px-7",
                })}
              >
                مشاهده محصولات
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
