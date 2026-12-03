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
      <section id="why-us" className="scroll-mt-24 bg-blue-900 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-white md:text-3xl">Why learn with Deutschino?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-blue-100 md:text-base">
              Clear explanations, structured materials and practical support throughout your learning journey.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-xl border border-white/20 bg-white p-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl sm:p-6"
              >
                <div className="mb-4 text-3xl">{benefit.icon}</div>
                <h3 className="text-sm font-bold text-blue-950 sm:text-lg">{benefit.title}</h3>
                <p className="mt-3 text-xs leading-7 text-gray-600 sm:text-sm sm:leading-8">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRICE */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-4xl rounded-2xl border border-gray-200 bg-gray-50 px-6 py-10 text-center shadow-sm md:px-12">
          <h2 className="text-2xl font-bold text-blue-950 md:text-3xl">Straightforward lesson pricing</h2>
          <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">Private one-to-one online German lessons, taught in English.</p>
          <p className="mt-6 text-4xl font-extrabold text-blue-950">€15 <span className="text-base font-medium text-gray-500">/ 60 minutes</span></p>
          <p className="mt-3 text-sm text-gray-600">No group classes. Your lesson is focused entirely on you.</p>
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
      <footer id="contact" className="relative scroll-mt-24 overflow-hidden bg-blue-950 text-white">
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
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 transition hover:text-white">
                    Message Masih about lessons
                  </a>
                </div>
                <div>
                  <p className="mb-1 font-semibold text-white">Phone</p>
                  <a href="tel:+989130061984" dir="ltr" className="inline-block hover:text-white">+98 913 006 1984</a>
                </div>
                <p className="text-blue-200">Online lessons available for learners worldwide.</p>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center md:items-start">
              <div className="flex flex-col items-center gap-3 md:flex-row">
                <img src="/logo.jpg" alt="Deutschino logo" width={90} height={90} loading="lazy" className="h-20 w-20 object-contain" />
                <div className="text-center md:text-left">
                  <h2 className="text-xl font-bold md:text-2xl">Deutschino Academy</h2>
                  <p className="mt-1 text-sm text-blue-200">Online German Language Lessons</p>
                </div>
              </div>
              <p className="mt-5 max-w-md text-center text-sm leading-8 text-blue-100 md:text-left">
                Learn German from beginner to upper-intermediate level with clear explanations and practical lessons in English.
              </p>
              <a href="/" className="mt-5 text-sm text-blue-200 underline underline-offset-4 transition hover:text-white">Visit the Persian website</a>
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
