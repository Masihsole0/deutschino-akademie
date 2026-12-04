
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Vazirmatn } from "next/font/google";
import { organizationSchema } from "./schema";

const GA_ID = "G-D1F86JPJC0";
const siteUrl = "https://deutschino.ir";

const vazir = Vazirmatn({
  subsets: ["arabic"],
});

const siteTitle =
  "آموزش زبان آلمانی در اصفهان | مسیح سلیمانی – آکادمی دویچینو";

const siteDescription =
  "کلاس زبان آلمانی در اصفهان و آنلاین با تدریس مستقیم مسیح سلیمانی؛ دوره‌های خصوصی و گروهی A1 تا B2، آموزش گرامر و مکالمه و آمادگی آزمون‌های زبان آلمانی.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: siteTitle,
  description: siteDescription,

  applicationName: "آکادمی دویچینو",

  authors: [
    {
      name: "مسیح سلیمانی",
      url: siteUrl,
    },
  ],

  creator: "مسیح سلیمانی",
  publisher: "آکادمی دویچینو",

  alternates: {
    canonical: "/",
    languages: {
      fa: "/",
      en: "/en",
      "x-default": "/en",
    },
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  keywords: [
    "آموزش زبان آلمانی اصفهان",
    "کلاس زبان آلمانی اصفهان",
    "مدرس زبان آلمانی اصفهان",
    "مسیح سلیمانی",
    "آکادمی دویچینو",
    "کلاس خصوصی زبان آلمانی",
    "کلاس گروهی زبان آلمانی",
    "کلاس آنلاین زبان آلمانی",
    "دوره زبان آلمانی A1",
    "دوره زبان آلمانی A2",
    "دوره زبان آلمانی B1",
    "دوره زبان آلمانی B2",
    "آموزش گرامر آلمانی",
    "کلاس مکالمه آلمانی",
  ],

  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "آکادمی دویچینو",
    title: siteTitle,
    description: siteDescription,
    url: "/",
    images: [
      {
        url: "/mee.jpg",
        alt: "مسیح سلیمانی، مدرس زبان آلمانی و مدیر آکادمی دویچینو",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/mee.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className={vazir.className}>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        {children}
      </body>
    </html>
  );
}
