const ITEMS = [
  "کتونی",
  "هودی",
  "شلوار",
  "تیشرت",
  "پرداخت امن",
  "ضمانت اصالت",
  "ارسال سریع",
  "سایزبندی کامل",
];

export function Marquee() {
  const loop = [...ITEMS, ...ITEMS];

  return (
    <div className="relative mt-10 overflow-hidden border-y border-white/10 bg-ink-900/70">
      <div className="marquee-track flex w-max items-center">
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-6 px-4 py-3.5 text-[11px] font-bold tracking-wide text-stone-500"
          >
            {item}
            <span aria-hidden className="text-brand-400/70">
              ✦
            </span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 start-0 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 end-0 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
    </div>
  );
}
