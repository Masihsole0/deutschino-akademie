import type { Metadata } from "next";
import Reviews from "../../components/reviews";

export const metadata: Metadata = {
  title: "Online German Lessons in English | A1–B2 | Deutschino",
  description:
    "Learn German online with private one-to-one lessons taught in English by Masih Soleimani. Levels A1 to B2. €15 per 60-minute lesson.",
  alternates: { canonical: "https://www.deutschino.ir/en" },
  openGraph: {
    title: "Private Online German Lessons in English | Deutschino",
    description:
      "One-to-one German lessons from A1 to B2, taught in English by Masih Soleimani. €15 per 60-minute lesson.",
    url: "https://www.deutschino.ir/en",
    siteName: "Deutschino",
    type: "website",
  },
};

const whatsappUrl =
  "https://wa.me/989130061984?text=" +
  encodeURIComponent(
    "Hello Masih! I'm interested in private online German lessons in English. Could you please share the available times?"
  );

const levels = [
  {
    title: "A1",
    description:
      "Start learning German from the beginning and build a strong foundation.",
  },
  {
    title: "A2",
    description:
      "Expand your vocabulary and communicate in everyday situations.",
  },
  {
    title: "B1",
    description:
      "Become a more independent German speaker in daily life.",
  },
  {
    title: "B2",
    description:
      "Develop confident, advanced communication for work, study and exams.",
  },
];

const benefits = [
  {
    icon: "📚",
    title: "Structured learning materials",
    description:
      "Learn with carefully selected course books and additional learning resources.",
  },
  {
    icon: "📝",
    title: "Personal worksheets",
    description:
      "Practise with additional exercises and materials designed to reinforce each lesson.",
  },
  {
    icon: "🎯",
    title: "Exam preparation",
    description:
      "Build your skills with practice tasks for recognised German exams, including Goethe and telc.",
  },
  {
    icon: "💬",
    title: "Guidance between lessons",
    description:
      "Get learning guidance and ask questions between scheduled lessons.",
  },
];

export default function EnglishHomePage() {
  return (
    <main
      lang="en"
      dir="ltr"
      className="min-h-screen overflow-x-hidden bg-white"
    >
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a
            href="/en"
            className="text-xl font-extrabold tracking-tight text-blue-950"
          >
            Deutschino
          </a>

          <nav
            aria-label="Main navigation"
            className="flex items-center gap-4 text-sm font-medium text-blue-950 sm:gap-7"
          >
            <a href="#levels" className="transition hover:text-blue-700">
              Levels
            </a>
            <a href="#about" className="transition hover:text-blue-700">
              About
            </a>
            <a
              href="#why-us"
              className="hidden transition hover:text-blue-700 sm:inline"
            >
              Why Deutschino
            </a>
            <a
              href="/"
              className="text-gray-500 underline underline-offset-4 transition hover:text-blue-950"
            >
              فارسی
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative flex min-h-[590px] items-center justify-center overflow-hidden px-6 py-24 text-center md:min-h-[650px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/germany.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-black/60"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-4xl">
          <h1 className="text-3xl font-extrabold leading-[1.35] tracking-tight text-white md:text-5xl md:leading-[1.3]">
            Learn German with confidence,
            <br />
            from <span className="text-amber-300">A1 to B2</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-100 md:text-lg md:leading-9">
            Learn German step by step with Masih Soleimani. Private,
            one-to-one online lessons taught in English for learners around
            the world.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask about private online German lessons on WhatsApp"
              className="inline-flex min-h-14 w-full max-w-xs items-center justify-center rounded-xl bg-green-700 px-9 py-4 text-base font-bold text-white transition hover:bg-green-600 sm:w-auto"
            >
              Ask about lessons
            </a>

            <a
              href="#levels"
              className="inline-flex min-h-12 items-center justify-center text-base font-medium text-white underline decoration-white/60 underline-offset-8 transition hover:text-amber-300"
            >
              Explore course levels
            </a>
          </div>

          <p className="mt-6 text-base font-semibold text-white">
            €15{" "}
            <span className="font-normal text-gray-200">
              / 60-minute private lesson
            </span>
          </p>
        </div>
      </section>

      {/* TRUST SIGNALS */}
      <section
        aria-label="Teacher credentials and experience"
        className="bg-white px-5 py-10 md:py-12"
      >
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            ["4+", "Years of teaching experience"],
            ["100+", "Learners taught"],
            ["telc B2", "German certificate"],
            ["A1–B2", "Teaching levels"],
          ].map(([number, description]) => (
            <div
              key={number}
              className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-5 text-center"
            >
              <p className="text-2xl font-bold text-blue-950">{number}</p>
              <p className="mt-1 text-xs leading-6 text-gray-600 sm:text-sm">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* LEVELS */}
      <section
        id="levels"
        className="scroll-mt-24 bg-gray-50 px-5 py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center md:mb-12">
            <h2 className="text-2xl font-bold text-blue-950 md:text-3xl">
              German courses from A1 to B2
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-gray-600 md:text-base">
              Whether you are a complete beginner or already know some
              German, your private lessons follow your level and goals.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {levels.map((level) => (
              <article
                key={level.title}
                className="flex flex-col rounded-xl border border-gray-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md sm:rounded-2xl sm:p-6"
              >
                <h3 className="text-base font-bold text-blue-950 sm:text-xl">
                  {level.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-gray-600 sm:text-base">
                  {level.description}
                </p>

                <a
                  href={`${whatsappUrl}%0A%0AI'm interested in level ${level.title}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg bg-blue-950 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-800 sm:rounded-xl sm:py-3"
                >
                  Ask about {level.title}
                </a>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-4xl text-left">
            <h3 className="text-xl font-bold text-blue-950 md:text-2xl">
              Private online German lessons taught in English
            </h3>

            <p className="mt-4 text-sm leading-8 text-gray-700 md:text-base md:leading-9">
              Deutschino offers individual online German lessons for
              international learners. Lessons are taught in English and
              cover the four core skills: speaking, listening, reading and
              writing. You can study from anywhere in the world, wherever
              you have a stable internet connection.
            </p>

            <p className="mt-3 text-sm leading-8 text-gray-700 md:text-base md:leading-9">
              Lessons are available from beginner level A1 through B2. We
              can work towards everyday communication, education, career
              goals or preparation for a German-language exam.
            </p>

            <div className="mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-950 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Discuss your learning goals
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT TEACHER */}
      <section
        id="about"
        className="scroll-mt-24 bg-white px-6 py-20 md:py-24"
      >
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 md:flex-row md:gap-16">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold leading-relaxed text-blue-950 md:text-3xl">
              Meet Masih Soleimani
              <span className="block text-lg font-medium text-gray-500 md:mt-2">
                Your German language teacher
              </span>
            </h2>

            <div className="mt-4 space-y-4 text-sm leading-8 text-gray-600 md:text-base md:leading-9">
              <p className="font-semibold text-gray-800">
                Hello and welcome! 👋
              </p>

              <p>
                I'm Masih Soleimani, a German language teacher with more
                than four years of teaching experience. I teach German
                from A1 to B2 and explain the language in English, so you
                can understand how German works from the very beginning.
              </p>

              <p>
                Our lessons focus on all four core skills: speaking,
                listening, reading and writing. We use structured
                materials, guided practice and examples that help you use
                German in real-life situations.
              </p>

              <p>
                Whether you are learning German for everyday life, work,
                higher education or an exam, lessons are adapted to your
                current level and personal goals.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-950 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Contact Masih
              </a>
            </div>
          </div>

          <div className="shrink-0">
            <img
              src="/mee.jpg"
              alt="Masih Soleimani, German language teacher at Deutschino"
              width={320}
              height={320}
              loading="lazy"
              className="h-64 w-64 rounded-full object-cover shadow-md md:h-80 md:w-80"
            />
          </div>
        </div>
      </section>

      {/* WHY DEUTSCHINO */}
      <section
        id="why-us"
        className="scroll-mt-24 bg-blue-900 px-6 py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Why learn with Deutschino?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-blue-100 md:text-base">
              Clear explanations, structured materials and practical
              support throughout your learning journey.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-xl border border-white/20 bg-white p-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl sm:p-6"
              >
                <div className="mb-4 text-3xl">{benefit.icon}</div>

                <h3 className="text-sm font-bold text-blue-950 sm:text-lg">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-xs leading-7 text-gray-600 sm:text-sm sm:leading-8">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <Reviews />

      {/* PRICE */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-4xl rounded-2xl border border-gray-200 bg-gray-50 px-6 py-10 text-center shadow-sm md:px-12">
          <h2 className="text-2xl font-bold text-blue-950 md:text-3xl">
            Straightforward lesson pricing
          </h2>

          <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
            Private one-to-one online German lessons, taught in English.
          </p>

          <p className="mt-6 text-4xl font-extrabold text-blue-950">
            €15{" "}
            <span className="text-base font-medium text-gray-500">
              / 60 minutes
            </span>
          </p>

          <p className="mt-3 text-sm text-gray-600">
            No group classes. Your lesson is focused entirely on you.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-green-700 px-8 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
          >
            Ask about available times
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="relative scroll-mt-24 overflow-hidden bg-blue-950 text-white"
      >
        <img
          src="/footer-bg.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-10"
        />

        <div className="absolute inset-0 bg-blue-950/75" />

        <div className="relative mx-auto max-w-6xl px-6 py-12">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
            <div className="text-left">
              <h2 className="mb-6 text-xl font-bold">Get in touch</h2>

              <div className="space-y-5 text-sm leading-8 text-blue-100">
                <div>
                  <p className="mb-1 font-semibold text-white">WhatsApp</p>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition hover:text-white"
                  >
                    Message Masih about lessons
                  </a>
                </div>

                <div>
                  <p className="mb-1 font-semibold text-white">Phone</p>

                  <a
                    href="tel:+989130061984"
                    dir="ltr"
                    className="inline-block hover:text-white"
                  >
                    +98 913 006 1984
                  </a>
                </div>

                <p className="text-blue-200">
                  Online lessons available for learners worldwide.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center md:items-start">
              <div className="flex flex-col items-center gap-3 md:flex-row">
                <img
                  src="/logo.jpg"
                  alt="Deutschino logo"
                  width={90}
                  height={90}
                  loading="lazy"
                  className="h-20 w-20 object-contain"
                />

                <div className="text-center md:text-left">
                  <h2 className="text-xl font-bold md:text-2xl">
                    Deutschino Academy
                  </h2>

                  <p className="mt-1 text-sm text-blue-200">
                    Online German Language Lessons
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-md text-center text-sm leading-8 text-blue-100 md:text-left">
                Learn German from beginner to upper-intermediate level
                with clear explanations and practical lessons in English.
              </p>

              <a
                href="/"
                className="mt-5 text-sm text-blue-200 underline underline-offset-4 transition hover:text-white"
              >
                Visit the Persian website
              </a>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-5 text-center text-xs text-blue-200">
            © 2026 Deutschino Academy | All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
