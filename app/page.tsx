
import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "آموزش زبان آلمانی در اصفهان | مسیح سلیمانی – آکادمی دویچینو",

  description:
    "کلاس زبان آلمانی در اصفهان و آنلاین با تدریس مستقیم مسیح سلیمانی؛ دوره‌های خصوصی و گروهی A1 تا B2، آموزش گرامر و مکالمه و آمادگی آزمون‌های زبان آلمانی.",

  alternates: {
    canonical: "https://www.deutschino.ir/",
    languages: {
      fa: "https://www.deutschino.ir/",
      en: "https://www.deutschino.ir/en",
      "x-default": "https://www.deutschino.ir/en",
    },
  },

  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "آکادمی دویچینو",
    title: "آموزش زبان آلمانی در اصفهان | مسیح سلیمانی – آکادمی دویچینو",
    description:
      "کلاس زبان آلمانی در اصفهان و آنلاین؛ آموزش خصوصی و گروهی A1 تا B2 با تدریس مستقیم مسیح سلیمانی.",
    url: "https://www.deutschino.ir/",
    images: [
      {
        url: "https://www.deutschino.ir/mee.jpg",
        width: 320,
        height: 320,
        alt: "مسیح سلیمانی، مدرس زبان آلمانی و مدیر آکادمی دویچینو",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "آموزش زبان آلمانی در اصفهان | آکادمی دویچینو",
    description:
      "کلاس خصوصی و گروهی زبان آلمانی A1 تا B2 با تدریس مسیح سلیمانی.",
    images: ["https://www.deutschino.ir/mee.jpg"],
  },
};

export default function Home() {
  return <HomeClient />;
}
