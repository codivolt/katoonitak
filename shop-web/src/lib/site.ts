export const SITE = {
  name: "کتونی تک",
  shortName: "کتونی تک",
  tagline: "کتونی تک، استایل خودتو تک کن",
  description:
    "کتونی تک؛ کفش و پوشاک باکلاس. کتونی، تیشرت، شلوار و هودی با انتخاب دست‌چین، سایزبندی کامل، پرداخت امن و ارسال سریع به سراسر ایران.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001",
  locale: "fa_IR",
  phone: "09013247898",
  email: "support@katoonitak.example",
  address: "میدان هفت حوض، ضلع شمال شرقی، بن بست سجاد، کتونی تک",
  englishName: "KATOONI TAK",
  englishTagline: "WEAR YOUR STYLE",
} as const;

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

export const SERVER_API_URL = process.env.API_URL ?? API_URL;

export const SHIPPING_THRESHOLD = 2_000_000;
export const SHIPPING_COST = 65_000;
