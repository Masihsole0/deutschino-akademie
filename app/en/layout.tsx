
import type { Metadata } from "next";
import { englishPageSchema } from "../schema";

const siteUrl = "https://www.deutschino.ir";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: "Online German Lessons with a Private Tutor | Deutschino",

  description:
    "Learn German online from A1 to B2 with Masih Soleimani. Personalised one-to-one German lessons taught in English for students worldwide.",

  applicationName: "Deutschino Academy",

  authors: [
    {
      name: "Masih Soleimani",
      url: `${siteUrl}/en`,
    },
  ],

  creator: "Masih Soleimani",
  publisher: "Deutschino Academy",

  alternates: {
    canonical: "/en",
    languages: {
      en: "/en",
      fa: "/",
      "x-default": "/en",
    },
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  keywords: [
    "online German lessons",
    "learn German online",
    "private German tutor",
    "German lessons in English",
    "German A1 course",
    "German A2 course",
    "German B1 course",
    "German B2 course",
    "one-to-one German lessons",
    "German language teacher",
    "Goethe exam preparation",
    "telc exam preparation",
    "Deutschino Academy",
    "Masih Soleimani",
  ],

  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fa_IR"],
    siteName: "Deutschino Academy",
    title: "Online German Lessons with a Private Tutor | Deutschino",
    description:
      "Learn German online from A1 to B2 with Masih Soleimani. Personalised German lessons taught in English for learners worldwide.",
    url: "/en",
    images: [
      {
        url: "/mee.jpg",
        width: 320,
        height: 320,
        alt: "Masih Soleimani, German language teacher",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Online German Lessons | Deutschino Academy",
    description:
      "Learn German online with Masih Soleimani. Private lessons from A1 to B2, taught in English.",
    images: ["/mee.jpg"],
  },
};

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(englishPageSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
    </>
  );
}
