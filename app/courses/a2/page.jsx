
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Clock3,
  GraduationCap,
  Headphones,
  Wallet,
} from "lucide-react";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";

export const metadata = {
  title: "کلاس زبان آلمانی A2 در اصفهان | خصوصی و گروهی | دویچینو",
  description:
    "آموزش زبان آلمانی A2 در اصفهان و آنلاین؛ کلاس خصوصی و گروهی با کتاب‌های Menschen A2.1 و A2.2، تدریس مستقیم مسیح سلیمانی و مشاوره رایگان.",
  alternates: {
    canonical: "https://www.deutschino.ir/courses/a2",
  },
  openGraph: {
    title: "کلاس زبان آلمانی A2 در اصفهان | آکادمی دویچینو",
    description:
      "ادامه یادگیری زبان آلمانی در سطح A2 با کلاس خصوصی و گروهی، حضوری در اصفهان و آنلاین.",
    url: "https://www.deutschino.ir/courses/a2",
    siteName: "Deutschino",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "https://www.deutschino.ir/books2.jpg",
        width: 900,
        height: 350,
        alt: "منابع آموزش زبان آلمانی A2 در آکادمی دویچینو",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "کلاس زبان آلمانی A2 در اصفهان | دویچینو",
    description:
      "آموزش زبان آلمانی سطح A2، خصوصی و گروهی، حضوری و آنلاین.",
    images: ["https://www.deutschino.ir/books2.jpg"],
  },
};

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "@id": "https://www.deutschino.ir/courses/a2#course",
  name: "دوره آموزش زبان آلمانی A2",
  description:
    "دوره آموزش زبان آلمانی سطح A2 در آکادمی دویچینو؛ شامل آموزش واژگان، گرامر، مکالمه و مهارت‌های چهارگانه با استفاده از کتاب‌های Menschen A2.1 و A2.2. امکان شرکت در کلاس خصوصی و گروهی به‌صورت حضوری در اصفهان و آنلاین.",
  url: "https://www.deutschino.ir/courses/a2",
  inLanguage: "de",
  educationalLevel: "A2",
  courseMode: ["حضوری", "آنلاین"],
  provider: {
    "@id": "https://www.deutschino.ir/#organization",
  },
  instructor: {
    "@type": "Person",
    "@id": "https://www.deutschino.ir/#person",
    name: "مسیح سلیمانی",
    jobTitle: "مدرس زبان آلمانی",
    url: "https://www.deutschino.ir/",
    worksFor: {
      "@id": "https://www.deutschino.ir/#organization",
    },
  },
  teaches: [
    "گرامر زبان آلمانی A2",
    "واژگان سطح A2",
    "مکالمه روزمره آلمانی",
    "صحبت درباره تجربیات و اتفاقات گذشته",
    "مهارت خواندن و نوشتن",
    "مهارت شنیدن و صحبت کردن",
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "صفحه اصلی",
      item: "https://www.deutschino.ir/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "دوره‌های زبان آلمانی",
      item: "https://www.deutschino.ir/#courses",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "کلاس زبان آلمانی A2",
      item: "https://www.deutschino.ir/courses/a2",
    },
  ],
};

const whatsappNumber = "989130061984";

const whatsappLink = (message) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const features = [
  {
    icon: Clock3,
    title: "مدت هر جلسه",
    description: "۹۰ دقیقه",
  },
  {
    icon: GraduationCap,
    title: "پیش‌نیاز",
    description: "تسلط به سطح A1",
  },
  {
    icon: BookOpen,
    title: "منابع آموزشی",
    description: "Menschen A2.1 و A2.2",
  },
  {
    icon: Headphones,
    title: "پشتیبانی",
    description: "رفع اشکال و بررسی تمرین‌ها",
  },
];

const outcomes = [
  "صحبت درباره موضوعات روزمره و تجربیات گذشته",
  "گسترش واژگان مربوط به زندگی، سفر و کار",
  "استفاده از گرامر سطح A2 و ساخت جمله‌های پیچیده‌تر",
  "بیان خواسته‌ها، علایق و برنامه‌های شخصی",
  "تقویت مهارت شنیدن، خواندن، نوشتن و مکالمه",
  "برقراری ارتباط مستقل‌تر در موقعیت‌های روزمره",
];

const faqs = [
  {
    question: "برای شرکت در کلاس A2 چه پیش‌نیازی لازم است؟",
    answer:
      "برای شرکت در دوره A2 لازم است سطح A1 زبان آلمانی را گذرانده باشید و با مباحث پایه این زبان آشنایی داشته باشید.",
  },
  {
    question: "در دوره A2 از چه منابعی استفاده می‌شود؟",
    answer:
      "منابع آموزشی این دوره شامل کتاب‌های Menschen A2.1 و Menschen A2.2 است.",
  },
  {
    question: "شهریه کلاس زبان آلمانی A2 چقدر است؟",
    answer:
      "هزینه بسته ۱۰ جلسه‌ای کلاس خصوصی ۱۱٬۹۰۰٬۰۰۰ تومان و کلاس گروهی ۵٬۵۰۰٬۰۰۰ تومان است. هر جلسه ۹۰ دقیقه برگزار می‌شود.",
  },
  {
    question: "کلاس‌های زبان آلمانی دویچینو در کدام منطقه اصفهان برگزار می‌شوند؟",
    answer:
      "کلاس‌های حضوری آکادمی دویچینو در اصفهان، خیابان آذر، خیابان خلجا، خیابان عمومی‌ها، بن‌بست قاسمی، پلاک ۵۴ برگزار می‌شوند. امکان شرکت در دوره به‌صورت آنلاین نیز وجود دارد.",
  },
  {
    question: "ظرفیت کلاس گروهی A2 چند نفر است؟",
    answer:
      "برای حفظ کیفیت آموزش، ظرفیت هر کلاس گروهی حداکثر ۶ نفر است.",
  },
  {
    question: "آیا خارج از کلاس هم پشتیبانی آموزشی دارم؟",
    answer:
      "بله. می‌توانید سؤالات و تمرین‌های خود را برای بررسی و رفع اشکال ارسال کنید و در طول دوره از پشتیبانی آموزشی بهره‌مند شوید.",
  },
  {
    question: "تفاوت کلاس خصوصی و گروهی A2 چیست؟",
    answer:
      "در کلاس خصوصی آموزش متناسب با شرایط و سرعت یادگیری شما پیش می‌رود. کلاس گروهی با ظرفیت حداکثر ۶ نفر برگزار می‌شود و فرصت تمرین مکالمه با زبان‌آموزان دیگر را فراهم می‌کند.",
  },
  {
    question: "چطور می‌توانم در دوره A2 ثبت‌نام کنم؟",
    answer:
      "از طریق دکمه‌های ثبت‌نام همین صفحه در واتساپ پیام بدهید تا برای انتخاب کلاس و شروع دوره راهنمایی شوید.",
  },
];

export default function A2Page() {
  return (
    <main className="min-h-screen bg-white text-[#0A2540]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(courseSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-7">
        {/* Logo */}
        <div className="mb-5 flex justify-center md:mb-8">
          <Link href="/" aria-label="صفحه اصلی دویچینو">
            <Image
              src="/logo.jpg"
              alt="لوگوی آکادمی دویچینو"
              width={120}
              height={120}
              className="h-16 w-auto md:h-20"
              priority
            />
          </Link>
        </div>

        {/* Introduction */}
        <section
          dir="rtl"
          className="mx-auto mt-3 max-w-4xl text-center md:mt-6"
        >
          <h1 className="mb-3 text-2xl font-bold leading-relaxed md:text-4xl">
            کلاس زبان آلمانی A2 در اصفهان؛ ادامه مسیر یادگیری
          </h1>

          <p className="mx-auto max-w-3xl text-sm leading-8 text-gray-600 md:text-base">
            اگر سطح A1 زبان آلمانی را گذرانده‌اید، در دوره A2 آکادمی
            دویچینو دانش زبانی خود را گسترش می‌دهید. آموزش خصوصی و گروهی،
            حضوری در اصفهان و آنلاین، با تمرکز بر گرامر، واژگان و مهارت‌های
            چهارگانه زبان آلمانی.
          </p>
        </section>

        {/* Banner */}
        <div className="mt-6 flex justify-center md:mt-8">
          <Image
            src="/books2.jpg"
            alt="کتاب‌ها و منابع آموزش زبان آلمانی A2، Menschen A2.1 و A2.2"
            width={900}
            height={350}
            className="h-auto w-full max-w-[220px] rounded-xl object-cover md:max-w-[380px]"
            priority
          />
        </div>

        {/* Features */}
        <section
          dir="rtl"
          className="mx-auto mt-7 grid max-w-4xl grid-cols-2 gap-x-4 gap-y-5 border-y border-gray-100 py-5 md:mt-8 md:grid-cols-4 md:gap-5"
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex flex-col items-center text-center"
              >
                <Icon
                  size={21}
                  strokeWidth={1.7}
                  className="mb-2 text-[#0A2540]"
                />

                <p className="mb-1 text-sm font-semibold">
                  {feature.title}
                </p>

                <p className="text-xs leading-6 text-gray-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* Learning Outcomes */}
        <section
          dir="rtl"
          className="mx-auto mt-10 max-w-4xl md:mt-12"
        >
          <h2 className="mb-4 text-xl font-bold md:text-2xl">
            بعد از A2 چه مهارت‌هایی خواهید داشت؟
          </h2>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-2 text-sm leading-8 text-gray-700 md:grid-cols-2 md:text-base">
            {outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-2">
                <span className="mt-1 text-[#0A2540]">✓</span>
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Teaching Advantage */}
        <section
          dir="rtl"
          className="mx-auto mt-10 max-w-4xl rounded-xl bg-[#F7F9FC] p-5 md:mt-12 md:p-7"
        >
          <h2 className="text-lg font-bold md:text-xl">
            آموزش مستقیم با مسیح سلیمانی
          </h2>

          <p className="mt-2 text-sm leading-8 text-gray-600 md:text-base">
            تمام کلاس‌های خصوصی و گروهی مستقیماً توسط مسیح سلیمانی برگزار
            می‌شوند. در طول دوره، با استفاده از کتاب‌های Menschen A2.1 و
            A2.2، جزوه‌ها و تمرین‌های تکمیلی، گرامر و واژگان را در کنار
            مکالمه و کاربرد عملی زبان آلمانی تمرین می‌کنید.
          </p>
        </section>

        {/* Pricing */}
        <section
          dir="rtl"
          className="mx-auto mt-10 max-w-3xl md:mt-14"
        >
          <h2 className="mb-2 text-center text-xl font-bold md:text-2xl">
            هزینه دوره A2
          </h2>

          <p className="mb-5 text-center text-xs text-gray-500 md:text-sm">
            بسته‌های ۱۰ جلسه‌ای؛ هر جلسه ۹۰ دقیقه
          </p>

          <div className="grid grid-cols-2 gap-3 md:gap-5">
            {/* Private */}
            <div className="overflow-hidden rounded-xl border border-gray-200">
              <div className="border-b border-gray-100 px-2 py-3 text-center md:py-4">
                <h3 className="text-sm font-bold md:text-lg">
                  کلاس خصوصی
                </h3>
              </div>

              <div className="p-3 text-center md:p-5">
                <p className="mb-2 text-xs text-gray-500">
                  ۱۰ جلسه
                </p>

                <div className="mb-1 flex items-center justify-center gap-1">
                  <Wallet size={19} className="shrink-0 text-[#0A2540]" />

                  <p className="text-lg font-bold text-[#0A2540] md:text-2xl">
                    ۱۱٬۹۰۰٬۰۰۰
                  </p>
                </div>

                <p className="mb-3 text-xs text-gray-500">تومان</p>

                <p className="mb-4 text-xs leading-6 text-gray-600">
                  هر جلسه ۱ میلیون و ۱۹۰ هزار تومان
                </p>

                <TrackedWhatsAppLink
                  href={whatsappLink(
                    "سلام، برای ثبت‌نام کلاس خصوصی زبان آلمانی A2 پیام می‌دهم. لطفاً درباره زمان‌بندی کلاس راهنمایی‌ام کنید."
                  )}
                  ariaLabel="ثبت‌نام کلاس خصوصی A2"
                  location="a2_private"
                  className="block w-full rounded-lg bg-[#0A2540] px-1 py-2.5 text-center text-xs font-semibold text-white transition-colors hover:bg-[#12385c] md:text-sm"
                >
                  ثبت‌نام خصوصی
                </TrackedWhatsAppLink>
              </div>
            </div>

            {/* Group */}
            <div className="overflow-hidden rounded-xl border border-gray-200">
              <div className="border-b border-gray-100 px-2 py-3 text-center md:py-4">
                <h3 className="text-sm font-bold md:text-lg">
                  کلاس گروهی
                </h3>
              </div>

              <div className="p-3 text-center md:p-5">
                <p className="mb-2 text-xs text-gray-500">
                  ۱۰ جلسه
                </p>

                <div className="mb-1 flex items-center justify-center gap-1">
                  <Wallet size={19} className="shrink-0 text-[#0A2540]" />

                  <p className="text-lg font-bold text-[#0A2540] md:text-2xl">
                    ۵٬۵۰۰٬۰۰۰
                  </p>
                </div>

                <p className="mb-3 text-xs text-gray-500">تومان</p>

                <p className="mb-1 text-xs text-gray-600">
                  هر جلسه ۵۵۰ هزار تومان
                </p>

                <p className="mb-3 text-xs font-semibold text-[#0A2540]">
                  حداکثر ۶ نفر
                </p>

                <TrackedWhatsAppLink
                  href={whatsappLink(
                    "سلام، برای ثبت‌نام کلاس گروهی زبان آلمانی A2 پیام می‌دهم. لطفاً درباره زمان شروع و ظرفیت کلاس راهنمایی‌ام کنید."
                  )}
                  ariaLabel="ثبت‌نام کلاس گروهی A2"
                  location="a2_group"
                  className="block w-full rounded-lg bg-[#0A2540] px-1 py-2.5 text-center text-xs font-semibold text-white transition-colors hover:bg-[#12385c] md:text-sm"
                >
                  ثبت‌نام گروهی
                </TrackedWhatsAppLink>
              </div>
            </div>
          </div>

          <p className="mt-4 text-center text-xs leading-7 text-gray-600 md:text-sm">
            شهریه هر دو نوع کلاس به‌صورت بسته‌های ۱۰ جلسه‌ای پرداخت می‌شود.
            تعداد کل جلسات دوره ثابت نیست و متناسب با روند یادگیری و پیشرفت
            زبان‌آموز تعیین می‌شود.
          </p>

          {/* Consultation */}
          <div className="mt-5 rounded-xl bg-[#F7F9FC] px-4 py-5 text-center md:py-6">
            <p className="mb-2 text-sm font-bold text-[#0A2540] md:text-base">
              هنوز برای انتخاب کلاس مطمئن نیستید؟
            </p>

            <p className="mb-3 text-xs text-gray-600 md:text-sm">
              قبل از ثبت‌نام، ۱۵ دقیقه مشاوره رایگان دریافت کنید.
            </p>

            <TrackedWhatsAppLink
              href={whatsappLink(
                "سلام، برای دریافت مشاوره رایگان درباره دوره A2 پیام می‌دهم."
              )}
              ariaLabel="دریافت مشاوره رایگان دوره A2"
              location="a2_consultation"
              className="inline-flex items-center justify-center rounded-lg border border-[#0A2540] px-5 py-2 text-xs font-semibold text-[#0A2540] transition-colors hover:bg-white md:text-sm"
            >
              دریافت مشاوره رایگان
            </TrackedWhatsAppLink>
          </div>
        </section>

        {/* FAQ */}
        <section
          dir="rtl"
          className="mx-auto mt-12 max-w-4xl md:mt-14"
        >
          <h2 className="mb-4 text-xl font-bold md:text-2xl">
            سؤالات متداول درباره کلاس زبان آلمانی A2
          </h2>

          <div className="divide-y divide-gray-100 border-y border-gray-100">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group py-3"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold leading-7 text-[#0A2540] marker:hidden md:text-base">
                  <span>{faq.question}</span>

                  <span className="shrink-0 text-lg font-normal text-gray-400 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-2 pr-1 text-sm leading-8 text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* SEO Content */}
        <section
          dir="rtl"
          className="mx-auto mt-10 max-w-4xl text-right md:mt-12"
          aria-labelledby="a2-course-guide"
        >
          <h2
            id="a2-course-guide"
            className="mb-4 text-xl font-bold md:text-2xl"
          >
            آموزش زبان آلمانی A2 در اصفهان و آنلاین
          </h2>

          <p className="mb-5 text-sm leading-8 text-gray-600 md:text-base">
            اگر سطح A1 زبان آلمانی را گذرانده‌اید و به دنبال ادامه یادگیری
            زبان آلمانی در اصفهان هستید، دوره A2 آکادمی دویچینو برای گسترش
            دانش زبانی و تقویت توانایی ارتباط در موقعیت‌های روزمره طراحی
            شده است. در این سطح با واژگان بیشتر، ساختارهای گرامری جدید و
            مکالمات متنوع‌تر آشنا می‌شوید. کلاس‌ها به‌صورت خصوصی و گروهی
            برگزار می‌شوند و می‌توانید با توجه به شرایط خود، کلاس حضوری
            در اصفهان یا دوره آنلاین را انتخاب کنید.
          </p>

          <h3 className="mb-2 text-lg font-bold md:text-xl">
            در دوره A2 زبان آلمانی چه چیزهایی یاد می‌گیرید؟
          </h3>

          <p className="mb-5 text-sm leading-8 text-gray-600 md:text-base">
            در سطح A2، مهارت شما در استفاده از زبان آلمانی در موقعیت‌های
            روزمره گسترش پیدا می‌کند. موضوعاتی مانند صحبت درباره تجربیات
            گذشته، زندگی روزمره، سفر، کار، اوقات فراغت، علایق و برنامه‌های
            شخصی در این سطح تمرین می‌شوند. همچنین با گرامر سطح A2 و ساخت
            جمله‌های متنوع‌تر آشنا خواهید شد. هدف این است که بتوانید در
            موقعیت‌های آشناتر، منظور خود را با جزئیات بیشتری بیان کنید و
            مکالمات روزمره را بهتر درک کنید.
          </p>

          <h3 className="mb-2 text-lg font-bold md:text-xl">
            کلاس خصوصی و گروهی زبان آلمانی A2 در اصفهان
          </h3>

          <p className="mb-5 text-sm leading-8 text-gray-600 md:text-base">
            در آکادمی دویچینو امکان انتخاب بین کلاس خصوصی و گروهی زبان
            آلمانی A2 وجود دارد. کلاس خصوصی برای افرادی مناسب است که
            ترجیح می‌دهند با برنامه و سرعت متناسب با شرایط خود پیش بروند.
            در کلاس گروهی، تعداد زبان‌آموزان حداکثر ۶ نفر است تا فرصت
            مشارکت و تمرین مکالمه برای همه فراهم باشد. هر جلسه ۹۰ دقیقه
            طول می‌کشد و شهریه دوره‌ها در بسته‌های ۱۰ جلسه‌ای محاسبه می‌شود.
          </p>

          <h3 className="mb-2 text-lg font-bold md:text-xl">
            محل برگزاری کلاس‌های حضوری دویچینو در اصفهان
          </h3>

          <p className="mb-5 text-sm leading-8 text-gray-600 md:text-base">
            کلاس‌های حضوری آموزش زبان آلمانی آکادمی دویچینو در اصفهان،
            خیابان آذر، خیابان خلجا، خیابان عمومی‌ها، بن‌بست قاسمی،
            پلاک ۵۴ برگزار می‌شوند. زبان‌آموزان می‌توانند برای مراجعه
            حضوری از موقعیت دقیق آکادمی در نقشه استفاده کنند. امکان
            شرکت در دوره به‌صورت آنلاین نیز فراهم است.
          </p>

          <div className="mb-5 text-sm leading-8">
            <a
              href="https://maps.app.goo.gl/gDKzYRhcxr3ZACZT6?g_st=ic"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0A2540] underline underline-offset-4"
            >
              مشاهده موقعیت آکادمی دویچینو روی نقشه و مسیریابی
            </a>
          </div>

          <h3 className="mb-2 text-lg font-bold md:text-xl">
            منابع آموزشی و پشتیبانی در طول دوره A2
          </h3>

          <p className="mb-5 text-sm leading-8 text-gray-600 md:text-base">
            در دوره A2 آکادمی دویچینو از کتاب‌های Menschen A2.1 و
            Menschen A2.2 به‌عنوان منابع آموزشی استفاده می‌شود. در کنار
            مطالعه کتاب، تمرین مهارت‌های چهارگانه، به‌ویژه شنیدن و صحبت
            کردن، بخش مهمی از فرایند یادگیری است. همچنین زبان‌آموزان
            می‌توانند خارج از زمان کلاس سؤالات و تمرین‌های خود را برای
            بررسی و رفع اشکال مطرح کنند.
          </p>

          <h3 className="mb-2 text-lg font-bold md:text-xl">
            مدرس دوره A2 آکادمی دویچینو
          </h3>

          <p className="mb-5 text-sm leading-8 text-gray-600 md:text-base">
            دوره‌های زبان آلمانی دویچینو با تدریس مسیح سلیمانی برگزار
            می‌شوند. در این دوره تلاش می‌شود آموزش گرامر و واژگان در کنار
            تمرین مکالمه و کاربرد عملی زبان پیش برود تا زبان‌آموز بتواند
            آموخته‌های خود را در موقعیت‌های مختلف روزمره به کار ببرد.
          </p>

          <h3 className="mb-2 text-lg font-bold md:text-xl">
            بعد از پایان سطح A2 چه مسیری پیش رو دارید؟
          </h3>

          <p className="text-sm leading-8 text-gray-600 md:text-base">
            پس از یادگیری مباحث سطح A2، می‌توانید مسیر آموزش زبان آلمانی
            خود را با سطح B1 ادامه دهید و برای برقراری ارتباط در موقعیت‌های
            متنوع‌تر آماده شوید. اگر هدف شما تقویت مهارت صحبت کردن است،
            شرکت در دوره‌های مکالمه زبان آلمانی نیز می‌تواند در کنار مسیر
            آموزشی به شما کمک کند.
          </p>

          <div className="mt-3 text-sm leading-8 md:text-base">
            <Link
              href="/courses/b1"
              className="font-semibold text-[#0A2540] underline underline-offset-4"
            >
              آشنایی با کلاس زبان آلمانی B1
            </Link>
            {" "}
            و{" "}
            <Link
              href="/courses/conversation"
              className="font-semibold text-[#0A2540] underline underline-offset-4"
            >
              دوره مکالمه زبان آلمانی
            </Link>
            {" "}
            را نیز ببینید.
          </div>
        </section>

        {/* Final CTA */}
        <section
          dir="rtl"
          className="mx-auto mb-8 mt-10 max-w-3xl border-t border-gray-100 pt-8 text-center md:mt-12"
        >
          <h2 className="mb-2 text-xl font-bold md:text-2xl">
            آماده ادامه یادگیری زبان آلمانی هستید؟
          </h2>

          <p className="mb-4 text-sm leading-7 text-gray-600">
            برای اطلاع از زمان شروع کلاس و ثبت‌نام A2 پیام بدهید.
          </p>

          <TrackedWhatsAppLink
            href={whatsappLink(
              "سلام، برای ثبت‌نام دوره زبان آلمانی A2 در آکادمی دویچینو پیام می‌دهم."
            )}
            ariaLabel="شروع ثبت‌نام دوره A2 در واتساپ"
            location="a2_final_cta"
            className="inline-flex items-center justify-center rounded-lg bg-[#0A2540] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#12385c] md:text-base"
          >
            شروع ثبت‌نام
          </TrackedWhatsAppLink>
        </section>
      </div>
    </main>
  );
}
