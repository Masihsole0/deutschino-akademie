
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reviews from "../../components/reviews";
import BackToTop from "@/components/BackToTop";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

function TrustSignals() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [started, setStarted] = useState(false);
  const [years, setYears] = useState(1);
  const [students, setStudents] = useState(1);
  const [levels, setLevels] = useState("");
  const [certificate, setCertificate] = useState("");

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const duration = 1500;
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      setYears(Math.min(4, Math.floor(1 + 3 * progress)));
      setStudents(Math.min(100, Math.floor(1 + 99 * progress)));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setYears(4);
        setStudents(100);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [started]);

  useEffect(() => {
    if (!started) return;

    const certificateText = "telc B2";
    let certificateIndex = 0;

    const typingTimer = setInterval(() => {
      certificateIndex++;
      setCertificate(certificateText.slice(0, certificateIndex));

      if (certificateIndex >= certificateText.length) {
        clearInterval(typingTimer);
      }
    }, 1500 / certificateText.length);

    const levelsText = "A1-B2";
    let levelsIndex = 0;

    const levelsTypingTimer = setInterval(() => {
      levelsIndex++;
      setLevels(levelsText.slice(0, levelsIndex));

      if (levelsIndex >= levelsText.length) {
        clearInterval(levelsTypingTimer);
      }
    }, 1500 / levelsText.length);

    return () => {
      clearInterval(typingTimer);
      clearInterval(levelsTypingTimer);
    };
  }, [started]);

  return (
    <div
      ref={containerRef}
      aria-label="Teacher credentials and experience"
      dir="ltr"
      className="mx-auto mt-5 grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3"
    >
      <div className="rounded-md border border-gray-200 bg-white/95 px-2 py-1.5 text-center">
        <p className="text-lg font-bold text-blue-950">{years}+</p>
        <p className="text-[11px] leading-4 text-gray-600">
          Years of teaching experience
        </p>
      </div>

      <div className="rounded-md border border-gray-200 bg-white/95 px-2 py-1.5 text-center">
        <p className="text-lg font-bold text-blue-950">{students}+</p>
        <p className="text-[11px] leading-4 text-gray-600">
          Learners taught
        </p>
      </div>

      <div className="rounded-md border border-gray-200 bg-white/95 px-2 py-1.5 text-center">
        <p className="text-lg font-bold text-blue-950">{certificate}</p>
        <p className="text-[11px] leading-4 text-gray-600">
          German certificate
        </p>
      </div>

      <div className="rounded-md border border-gray-200 bg-white/95 px-2 py-1.5 text-center">
        <p className="text-lg font-bold text-blue-950">{levels}</p>
        <p className="text-[11px] leading-4 text-gray-600">
          Teaching levels
        </p>
      </div>
    </div>
  );
}

export default function EnglishHomePage() {
  const getWhatsAppUrl = (message: string) =>
    `https://wa.me/989130061984?text=${encodeURIComponent(message)}`;

  const whatsappUrl = getWhatsAppUrl(
    "Hello Masih! I'm interested in private online German lessons in English. Could you please share the available times?"
  );

  const trackEvent = (eventName: string, location: string) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", eventName, {
        link_location: location,
        transport_type: "beacon",
      });
    }
  };

  const courses = [
    {
      title: "A1",
      description:
        "Start learning German from zero and build a strong foundation in grammar, vocabulary and communication.",
    },
    {
      title: "A2",
      description:
        "Expand your German vocabulary and improve your ability to communicate in everyday situations.",
    },
    {
      title: "B1",
      description:
        "Develop independent communication skills and use German more confidently in daily life.",
    },
    {
      title: "B2",
      description:
        "Improve your German for advanced communication, education, work and exam preparation.",
    },
  ];

  const benefits = [
    {
      icon: "👨‍🏫",
      title: "Direct teaching",
      description:
        "All lessons are taught directly by Masih Soleimani, without handing your classes over to another teacher.",
    },
    {
      icon: "📚",
      title: "Structured learning",
      description:
        "Learn with carefully selected course books, personal worksheets and additional practice materials.",
    },
    {
      icon: "🎯",
      title: "Exam preparation",
      description:
        "Develop your skills with practice tasks and preparation materials for recognised exams such as Goethe and telc.",
    },
    {
      icon: "💬",
      title: "Support between lessons",
      description:
        "Ask questions and receive learning guidance between scheduled lessons.",
    },
  ];

  const faqs = [
    {
      question: "Can I learn German online from another country?",
      answer:
        "Yes. Deutschino Academy offers private online German lessons for learners worldwide. You can study from home regardless of your country or location.",
    },
    {
      question: "Are German lessons taught in English?",
      answer:
        "Yes. Lessons are taught directly by Masih Soleimani, with explanations in English to help international learners understand German grammar, vocabulary and communication.",
    },
    {
      question: "Which German levels do you teach?",
      answer:
        "Courses are available from A1 to B2. Beginners can start from zero and progress through the levels with a structured learning programme.",
    },
    {
      question: "Are the lessons private or group classes?",
      answer:
        "The international online programme currently offers private one-to-one lessons, allowing the teaching pace and content to be adapted to your goals.",
    },
    {
      question: "How much does a private German lesson cost?",
      answer:
        "A private online German lesson costs €15 for 60 minutes.",
    },
    {
      question: "Can I prepare for Goethe or telc exams?",
      answer:
        "Yes. Lessons can include exam preparation, practice exercises and learning materials for recognised German examinations such as Goethe and telc.",
    },
    {
      question: "Who will teach my German lessons?",
      answer:
        "All lessons are taught directly by Masih Soleimani, a German language teacher with a telc B2 certificate and more than four years of teaching experience.",
    },
  ];

  return (
    <main
      lang="en"
      dir="ltr"
      className="min-h-screen overflow-x-hidden bg-white"
    >
      {/* NAVBAR */}
      <header className="w-full bg-white px-3 py-2">
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg font-bold text-blue-900 md:text-2xl">
              Academy
            </span>

            <Image
              src="/logo.jpg"
              width={256}
              height={256}
              alt="Deutschino Academy logo"
              className="h-16 w-16 object-contain md:h-20 md:w-20"
            />

            <span className="text-lg font-bold text-blue-900 md:text-2xl">
              Deutschino
            </span>
          </div>

          <nav
            aria-label="Main navigation"
            className="mt-2 flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-3 gap-y-3 border-t border-gray-100 pt-3"
          >
            <a
              href="#why-us"
              className="text-sm font-medium text-blue-900 transition hover:text-blue-600"
            >
              Why Deutschino?
            </a>

            <span className="h-1 w-1 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />

            <a
              href="#courses"
              className="text-sm font-medium text-blue-900 transition hover:text-blue-600"
            >
              Courses
            </a>

            <span className="h-1 w-1 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />

            <a
              href="#about"
              className="text-sm font-medium text-blue-900 transition hover:text-blue-600"
            >
              About the teacher
            </a>

            <span className="h-1 w-1 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />

            <a
              href="#reviews"
              className="text-sm font-medium text-blue-900 transition hover:text-blue-600"
            >
              Student reviews
            </a>

            <span className="h-1 w-1 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />

            <a
              href="#faq"
              className="text-sm font-medium text-blue-900 transition hover:text-blue-600"
            >
              FAQ
            </a>

            <span className="h-1 w-1 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />

            <a
              href="#contact"
              className="text-sm font-medium text-blue-900 transition hover:text-blue-600"
            >
              Contact
            </a>

            <span className="h-1 w-1 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />

            <Link
              href="/"
              hrefLang="fa"
              lang="fa"
              className="text-sm font-medium text-gray-500 underline underline-offset-4 transition hover:text-blue-950"
            >
              فارسی
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative flex min-h-[590px] items-center justify-center overflow-hidden px-6 py-12 text-center md:min-h-[650px] md:py-14">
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
          <h1 className="text-3xl font-extrabold leading-[1.7] tracking-tight text-white md:text-5xl md:leading-[1.6]">
            Learn German online,
            <br />
            from <span className="text-amber-300">A1 to B2</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-100 md:text-lg md:leading-9">
            Learn German with direct instruction from Masih Soleimani.
            Private one-to-one online lessons taught in English for
            learners around the world.
          </p>

          <TrustSignals />

          <div className="mt-6 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <a
              href={whatsappUrl}
              onClick={() => trackEvent("whatsapp_click", "hero")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask about private online German lessons on WhatsApp"
              className="inline-flex min-h-14 w-full max-w-xs items-center justify-center rounded-xl bg-green-700 px-9 py-4 text-base font-bold text-white transition hover:bg-green-600 sm:w-auto"
            >
              Get a free consultation
            </a>

            <a
              href="#courses"
              className="inline-flex min-h-12 items-center justify-center gap-2 text-base font-medium text-white underline decoration-white/60 underline-offset-8 transition hover:text-amber-300"
            >
              <span>Explore courses</span>
              <span className="text-lg no-underline" aria-hidden="true">↓</span>
            </a>
          </div>

          <p className="mt-5 text-sm font-semibold text-white">
            €15 / 60-minute private lesson
          </p>
        </div>
      </section>

      {/* WHY DEUTSCHINO */}
      <section
        id="why-us"
        className="scroll-mt-[-40px] bg-white px-6 py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-blue-950 md:text-3xl">
              Why choose Deutschino Academy?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-gray-600 md:text-base">
              From direct teaching by Masih Soleimani to a structured
              learning path, you know exactly who teaches you and how
              your German lessons are organised.
            </p>
          </div>

          <div
            dir="ltr"
            className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5"
          >
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-xl border border-blue-800 bg-blue-900 p-4 text-center transition duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-lg sm:rounded-2xl sm:p-6"
              >
                <div className="mb-4 text-3xl">
                  {benefit.icon}
                </div>

                <h3 className="text-sm font-bold text-white sm:text-lg">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-xs leading-7 text-blue-100 sm:text-sm sm:leading-8">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section
        id="courses"
        className="scroll-mt-[-110px] bg-gray-50 px-5 py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center md:mb-12">
            <h2 className="text-2xl font-bold text-blue-950 md:text-3xl">
              German courses from A1 to B2
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-gray-600 md:text-base">
              Whether you are a complete beginner or already know some
              German, choose the level that matches your current skills
              and learning goals.
            </p>
          </div>

          <div
            dir="ltr"
            className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3"
          >
            {courses.map((course) => {
              const courseMessage =
                `Hello Masih! I'm interested in private online German lessons at level ${course.title}. Could you please share the available times?`;

              return (
                <article
                  key={course.title}
                  className="flex flex-col rounded-xl border border-gray-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md sm:rounded-2xl sm:p-6"
                >
                  <h3 className="text-base font-bold text-blue-950 sm:text-xl">
                    German {course.title} Course
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-gray-600 sm:text-base">
                    {course.description}
                  </p>

                  <p className="mt-3 text-sm font-bold leading-7 text-blue-900">
                    €15 / 60-minute lesson
                  </p>

                  <a
                    href={getWhatsAppUrl(courseMessage)}
                    onClick={() =>
                      trackEvent("whatsapp_click", `course_${course.title}`)
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg bg-blue-950 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-800 sm:rounded-xl sm:py-3"
                  >
                    Ask about {course.title}
                  </a>
                </article>
              );
            })}
          </div>

          {/* SEO CONTENT */}
          <div className="mx-auto mt-12 max-w-4xl text-left">
            <h3 className="text-xl font-bold text-blue-950 md:text-2xl">
              Private online German lessons taught in English
            </h3>

            <p className="mt-4 text-sm leading-8 text-gray-700 md:text-base md:leading-9">
              Deutschino Academy offers private online German lessons
              taught directly by Masih Soleimani. Lessons are available
              for international learners, wherever they are in the world.
              The learning programme covers levels A1 to B2 and focuses
              on the four essential language skills: listening, speaking,
              reading and writing.
            </p>

            <p className="mt-3 text-sm leading-8 text-gray-700 md:text-base md:leading-9">
              If you are starting from the beginning, A1 is the right
              place to start. You can then continue through A2, B1 and B2,
              developing your German step by step. Lessons can be adapted
              to your goals, whether you are learning for everyday
              communication, work, higher education or exam preparation.
            </p>

            <p className="mt-3 text-sm leading-8 text-gray-700 md:text-base md:leading-9">
              Lessons combine structured course books, additional
              worksheets and guided practice. You will learn with
              explanations in English and exercises designed to help
              you use German in real-life situations.
            </p>

            <div className="mt-6">
              <a
                href={whatsappUrl}
                onClick={() => trackEvent("whatsapp_click", "courses")}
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
        className="scroll-mt-[-140px] bg-white px-6 py-20 md:py-24"
      >
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 md:flex-row md:gap-16">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold leading-relaxed text-blue-950 md:text-3xl">
              Masih Soleimani

              <span className="block text-lg font-medium text-gray-500 md:mt-2">
                German language teacher and founder of Deutschino Academy
              </span>
            </h2>

            <div className="mt-4 space-y-4 text-sm leading-8 text-gray-600 md:text-base md:leading-9">
              <p className="font-semibold text-gray-800">
                Hello and welcome! 👋
              </p>

              <p>
                I'm Masih Soleimani, a German language teacher with a
                telc B2 certificate and more than four years of teaching
                experience. At Deutschino Academy, I teach German directly
                from A1 to B2.
              </p>

              <p>
                Our lessons focus on all four core language skills:
                speaking, listening, reading and writing, helping you
                use what you learn in real-life situations.
              </p>

              <p>
                I use established course books, personal worksheets and
                additional exercises to create a structured learning
                experience. You can also ask questions and receive
                learning guidance between lessons.
              </p>

              <p>
                Whether your goal is everyday communication, work,
                higher education or a German-language exam, lessons
                are adapted to your level and personal goals.
              </p>

              <a
                href="tel:+989130061984"
                onClick={() => trackEvent("phone_click", "about")}
                aria-label="Call Masih Soleimani"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-950 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Contact the teacher
              </a>
            </div>
          </div>

          <div className="shrink-0">
            <Image
              src="/mee.jpg"
              alt="Masih Soleimani, German language teacher and founder of Deutschino Academy"
              width={320}
              height={320}
              sizes="(max-width: 768px) 256px, 320px"
              className="h-64 w-64 rounded-full object-cover shadow-md md:h-80 md:w-80"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-20 bg-gray-50 px-5 py-20 md:py-24"
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-blue-950 md:text-3xl">
              Frequently asked questions about online German lessons
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-gray-600 md:text-base">
              Find out more about our online German courses, teaching
              method, prices and lessons.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:border-blue-200"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold leading-7 text-blue-950 md:text-base">
                  <span>{faq.question}</span>

                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xl text-blue-700 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-8 text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href={whatsappUrl}
              onClick={() => trackEvent("whatsapp_click", "faq")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-950 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Ask another question
            </a>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section
        id="reviews"
        className="bg-white py-16 md:py-20"
      >
        <Reviews />
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="relative scroll-mt-[-80px] overflow-hidden bg-blue-950 text-white"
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

            {/* CONTACT */}
            <div className="text-left">
              <h2 className="mb-6 text-xl font-bold">
                Contact information
              </h2>

              <div className="space-y-5 text-sm leading-8 text-blue-100">
                <div>
                  <p className="mb-2 font-semibold text-white">
                    Academy address
                  </p>

                  <address className="not-italic">
                    No. 54, Ghasemi Dead End, Omumiha Street,
                    Khajeh Street, Azar Street, Isfahan, Iran
                  </address>

                  <div className="mt-3 max-w-sm overflow-hidden rounded-xl">
                    <iframe
                      src="https://www.google.com/maps?q=32.6567661,51.6615963&output=embed"
                      width="100%"
                      height="160"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      title="Deutschino Academy location in Isfahan, Iran"
                    />
                  </div>

                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=32.6567661%2C51.6615963"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center justify-center rounded-lg bg-green-700 px-4 py-2 text-sm text-white transition hover:bg-green-600"
                  >
                    Get directions
                  </a>
                </div>

                <div>
                  <p className="mb-1 font-semibold text-white">
                    Phone
                  </p>

                  <a
                    href="tel:+989130061984"
                    dir="ltr"
                    className="inline-block hover:text-white"
                  >
                    +98 913 006 1984
                  </a>
                </div>

                <div>
                  <p className="mb-1 font-semibold text-white">
                    Lessons and registration
                  </p>

                  <a
                    href={whatsappUrl}
                    onClick={() => trackEvent("whatsapp_click", "footer")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block underline underline-offset-4 transition hover:text-white"
                  >
                    Message us on WhatsApp
                  </a>
                </div>

                <p className="text-blue-200">
                  Private online lessons available worldwide.
                </p>
              </div>
            </div>

            {/* ACADEMY */}
            <div className="flex flex-col items-center justify-center md:items-start">
              <div className="flex flex-col items-center gap-3 md:flex-row">
                <Image
                  src="/logo.jpg"
                  alt="Deutschino Academy logo"
                  width={90}
                  height={90}
                  className="h-20 w-20 object-contain"
                />

                <div className="text-center md:text-left">
                  <h2 className="text-xl font-bold md:text-2xl">
                    Deutschino Academy
                  </h2>

                  <p className="mt-1 text-sm text-blue-200">
                    German Language Academy
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-md text-center text-sm leading-8 text-blue-100 md:text-left">
                Learn German from beginner to upper-intermediate level
                with direct teaching, structured materials and practical
                online lessons in English.
              </p>

              <Link
                href="/"
                hrefLang="fa"
                className="mt-5 text-sm text-blue-200 underline underline-offset-4 transition hover:text-white"
              >
                Visit the Persian website
              </Link>
            </div>
          </div>

          {/* COPYRIGHT */}
          <div className="mt-10 border-t border-white/10 pt-5 text-center text-xs text-blue-200">
            © 2026 Deutschino Academy | All rights reserved.
          </div>
        </div>
      </footer>

      <BackToTop />
    </main>
  );
}
