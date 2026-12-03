import type { Metadata } from "next";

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
    description: "Start learning German from the beginning and build a strong foundation.",
  },
  {
    title: "A2",
    description: "Expand your vocabulary and communicate in everyday situations.",
  },
  {
    title: "B1",
    description: "Become a more independent German speaker in daily life.",
  },
  {
    title: "B2",
    description: "Develop confident, advanced communication for work, study and exams.",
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
    <main lang="en" dir="ltr" className="min-h-screen overflow-x-hidden bg-white">
      {/* NAVBAR — English version, using the same white and navy visual style */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="/en" className="text-xl font-extrabold tracking-tight text-blue-950">
            Deutschino
          </a>
          <nav aria-label="Main navigation" className="flex items-center gap-4 text-sm font-medium text-blue-950 sm:gap-7">
            <a href="#levels" className="transition hover:text-blue-700">Levels</a>
            <a href="#about" className="transition hover:text-blue-700">About</a>
            <a href="#why-us" className="hidden transition hover:text-blue-700 sm:inline">Why Deutschino</a>
            <a href="/" className="text-gray-500 underline underline-offset-4 transition hover:text-blue-950">فارسی</a>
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
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-4xl">
