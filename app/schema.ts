
const websiteUrl = "https://www.deutschino.ir";

const newLatitude = 32.6567661;
const newLongitude = 51.6615963;

const newAddress =
  "خیابان آذر، خیابان خلجا، خیابان عمومی‌ها، بن‌بست قاسمی، پلاک ۵۴";

const newMapUrl =
  "https://www.google.com/maps?q=32.6567661,51.6615963";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${websiteUrl}/#website`,
      name: "آکادمی دویچینو",
      alternateName: ["Deutschino Akademie", "Deutschino"],
      url: websiteUrl,
      inLanguage: "fa-IR",
      publisher: {
        "@id": `${websiteUrl}/#organization`,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${websiteUrl}/#webpage`,
      url: websiteUrl,
      name: "آموزش زبان آلمانی در اصفهان | مسیح سلیمانی – آکادمی دویچینو",
      description:
        "کلاس زبان آلمانی در اصفهان و آنلاین با تدریس مستقیم مسیح سلیمانی؛ دوره‌های خصوصی و گروهی A1 تا B2، آموزش گرامر و مکالمه و آمادگی آزمون‌های زبان آلمانی.",
      isPartOf: {
        "@id": `${websiteUrl}/#website`,
      },
      about: [
        {
          "@id": `${websiteUrl}/#organization`,
        },
        {
          "@id": `${websiteUrl}/#instructor`,
        },
      ],
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${websiteUrl}/mee.jpg`,
      },
      inLanguage: "fa-IR",
    },
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": `${websiteUrl}/#organization`,
      name: "آکادمی دویچینو",
      alternateName: ["Deutschino Akademie", "Deutschino"],
      url: websiteUrl,
      description:
        "آکادمی دویچینو برگزارکننده کلاس‌های آموزش زبان آلمانی در اصفهان و آنلاین با تدریس مسیح سلیمانی؛ شامل دوره‌های خصوصی و گروهی A1 تا B2، گرامر، مکالمه و آمادگی آزمون.",
      logo: {
        "@type": "ImageObject",
        url: `${websiteUrl}/logo.jpg`,
      },
      image: {
        "@type": "ImageObject",
        url: `${websiteUrl}/mee.jpg`,
      },
      telephone: "+989130061984",
      address: {
        "@type": "PostalAddress",
        streetAddress: newAddress,
        addressLocality: "اصفهان",
        addressRegion: "اصفهان",
        addressCountry: "IR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: newLatitude,
        longitude: newLongitude,
      },
      hasMap: newMapUrl,
      employee: {
        "@id": `${websiteUrl}/#instructor`,
      },
      areaServed: [
        {
          "@type": "City",
          name: "اصفهان",
        },
        {
          "@type": "Country",
          name: "ایران",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+989130061984",
        contactType: "customer service",
        availableLanguage: ["Persian", "German"],
      },
    },
    {
      "@type": "Person",
      "@id": `${websiteUrl}/#instructor`,
      name: "مسیح سلیمانی",
      alternateName: "Masih Soleimani",
      url: websiteUrl,
      image: {
        "@type": "ImageObject",
        url: `${websiteUrl}/mee.jpg`,
      },
      description:
        "مدرس زبان آلمانی و مدیر آکادمی دویچینو در اصفهان؛ دارای مدرک زبان آلمانی telc B2 و برگزارکننده کلاس‌های حضوری و آنلاین از سطح A1 تا B2.",
      jobTitle: "مدرس زبان آلمانی و مدیر آکادمی دویچینو",
      worksFor: {
        "@id": `${websiteUrl}/#organization`,
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: "telc Deutsch B2",
        credentialCategory: "Language proficiency certificate",
      },
      knowsLanguage: ["Persian", "German"],
      knowsAbout: [
        "آموزش زبان آلمانی",
        "گرامر زبان آلمانی",
        "مکالمه زبان آلمانی",
        "آموزش زبان آلمانی سطح A1",
        "آموزش زبان آلمانی سطح A2",
        "آموزش زبان آلمانی سطح B1",
        "آموزش زبان آلمانی سطح B2",
        "آمادگی آزمون‌های زبان آلمانی",
      ],
    },
  ],
};
