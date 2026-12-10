import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/dfy-ai-launch/Reveal";
import {
  NAV,
  HERO_STATS,
  MARQUEE_ROLES,
  CURRICULUM,
  PLANS,
  BONUSES,
  FOR_YOU,
  NOT_FOR_YOU,
  FAQS,
  ENROLL_FEATURES,
} from "@/lib/dfy-ai-launch-content";

export function DfyAiLaunchPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f1ee] antialiased">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <a href="#top" className="flex items-center gap-2 text-[#f2f1ee]">
            <span className="text-2xl font-bold tracking-tight">Mindly</span>
          </a>
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                className="rounded-full px-4 py-2 text-[15px] text-[#f2f1ee]/70 transition-colors hover:bg-white/5 hover:text-[#f2f1ee]"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#pricing"
            className="rounded-full bg-[#ff6f00] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Enroll Now
          </a>
        </div>
      </header>

      <main id="top" className="overflow-hidden">
        {/* Hero */}
        <section className="relative px-5 pb-16 pt-20 md:px-8 md:pt-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[60rem] max-w-none -translate-x-1/2 rounded-full bg-[#ff6f00]/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-4xl text-center">
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#ff6f00]">
                Master Generative AI & ChatGPT
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-[-0.035em] text-balance md:text-7xl">
                Stop getting generic AI results.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#f2f1ee]/70">
                Our advanced prompt engineering course teaches you to command AI, save 10+ hours a
                week, and build a portfolio of high-value work. Join today!
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#pricing"
                  className="rounded-full bg-[#ff6f00] px-6 py-3 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
                >
                  Enroll Now — Save $169
                </a>
                <a
                  href="#curriculum"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-[15px] font-medium text-[#f2f1ee] transition-colors hover:bg-white/10"
                >
                  View Curriculum
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.4} className="relative mt-14">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {MARQUEE_ROLES.concat(MARQUEE_ROLES).map((r, i) => (
                <span
                  key={i}
                  className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-[#f2f1ee]/80"
                >
                  {r}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Hero stats */}
        <section className="px-5 pb-20 md:px-8">
          <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
            {HERO_STATS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="h-full rounded-[1.75rem] border border-white/10 bg-[#141414] p-8">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#ff6f00]">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-[#f2f1ee]/80">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Testimonial */}
        <section id="testimonials" className="px-5 pb-20 md:px-8">
          <Reveal className="mx-auto max-w-4xl">
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#1a1a1a] to-[#141414] p-10 text-center md:p-14">
              <p className="text-2xl leading-relaxed text-[#f2f1ee] md:text-3xl">
                "My manager was blown away. I used a technique from Module 4 to generate a full
                marketing strategy in an afternoon. This course didn't just teach me AI, it got me
                noticed."
              </p>
              <div className="mt-8">
                <p className="text-lg font-semibold text-[#f2f1ee]">Cooper Geidt</p>
                <p className="text-sm text-[#f2f1ee]/60">Senior Prompt Engineer</p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Curriculum */}
        <section id="curriculum" className="px-5 pb-24 md:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.14em] text-[#f2f1ee]/50">
                Curriculum Overview
              </p>
              <h2 className="text-4xl font-bold leading-[1.02] tracking-[-0.035em] md:text-6xl">
                Unlock the secret sauce behind world‑class products.
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {CURRICULUM.map((c, i) => (
                <Reveal key={c.title} delay={(i % 2) * 0.1}>
                  <div className="h-full rounded-[1.75rem] border border-white/10 bg-[#141414] p-8">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#ff6f00]">
                      {c.week}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#f2f1ee]">
                      {c.title}
                    </h3>
                    <ul className="mt-6 space-y-3">
                      {c.lessons.map((l, li) => (
                        <li key={li} className="flex items-start gap-3 text-[#f2f1ee]/75">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs text-[#ff6f00]">
                            {String(li + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[15px] leading-relaxed">{l}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="px-5 pb-24 md:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.14em] text-[#f2f1ee]/50">
                Our Pricing
              </p>
              <h2 className="text-4xl font-bold leading-[1.02] tracking-[-0.035em] md:text-6xl">
                Choose Your Path to AI Mastery
              </h2>
            </Reveal>

            <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
              {PLANS.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.1}>
                  <div
                    className={`relative h-full rounded-[2rem] border p-8 ${
                      p.popular
                        ? "border-[#ff6f00]/40 bg-gradient-to-b from-[#1a1a1a] to-[#141414]"
                        : "border-white/10 bg-[#141414]"
                    }`}
                  >
                    {p.popular && (
                      <span className="absolute right-6 top-6 rounded-full bg-[#ff6f00] px-3 py-1 text-xs font-semibold text-white">
                        Most popular
                      </span>
                    )}
                    <h3 className="text-xl font-semibold text-[#f2f1ee]">{p.name}</h3>
                    <p className="mt-2 text-4xl font-bold tracking-[-0.03em] text-[#f2f1ee]">
                      {p.price}
                    </p>
                    <p className="mt-3 text-sm text-[#f2f1ee]/60">{p.desc}</p>
                    <p className="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-[#f2f1ee]/50">
                      What's included
                    </p>
                    <ul className="mt-4 space-y-3">
                      {p.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-[15px] text-[#f2f1ee]/80"
                        >
                          <span className="mt-1 text-[#ff6f00]">✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#"
                      className="mt-8 block rounded-full bg-[#ff6f00] px-6 py-3 text-center text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
                    >
                      {p.cta}
                    </a>
                    <p className="mt-3 text-center text-sm text-[#f2f1ee]/50">{p.sub}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2} className="mx-auto mt-10 max-w-4xl">
              <div className="rounded-[1.75rem] border border-[#ff6f00]/30 bg-[#ff6f00]/5 p-8 text-center">
                <p className="text-lg font-semibold text-[#f2f1ee]">
                  Sign up before Friday and get $396 in bonuses
                </p>
                <ul className="mt-5 space-y-2 text-[#f2f1ee]/80">
                  {BONUSES.map((b) => (
                    <li key={b} className="text-[15px]">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Is this for you */}
        <section className="px-5 pb-24 md:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.14em] text-[#f2f1ee]/50">
                Is this for you?
              </p>
              <h2 className="text-4xl font-bold leading-[1.02] tracking-[-0.035em] md:text-6xl">
                This Course Is a Perfect Fit If You're Ready to ...
              </h2>
            </Reveal>
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-[1.75rem] border border-white/10 bg-[#141414] p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#ff6f00]">
                    This is for you if:
                  </p>
                  <ul className="mt-5 space-y-3">
                    {FOR_YOU.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[15px] text-[#f2f1ee]/80">
                        <span className="mt-1 text-[#ff6f00]">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="h-full rounded-[1.75rem] border border-white/10 bg-[#141414] p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#f2f1ee]/50">
                    This is not for you if:
                  </p>
                  <ul className="mt-5 space-y-3">
                    {NOT_FOR_YOU.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[15px] text-[#f2f1ee]/60">
                        <span className="mt-1 text-[#f2f1ee]/40">✕</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Meet Your Instructor */}
        <section className="px-5 pb-24 md:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.14em] text-[#f2f1ee]/50">
                Meet Your Instructor
              </p>
              <h2 className="text-4xl font-bold leading-[1.02] tracking-[-0.035em] md:text-6xl">
                Your Guide to the AI Revolution
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mx-auto mt-12 max-w-4xl">
              <div className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#1a1a1a] to-[#141414] p-8 md:p-12">
                <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
                  <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-[#ff6f00]/20 text-4xl font-bold text-[#ff6f00]">
                    CG
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-[#f2f1ee]">Cooper Geidt</h3>
                    <p className="text-sm text-[#ff6f00]">Senior Prompt Engineer</p>
                    <p className="mt-5 text-[15px] leading-relaxed text-[#f2f1ee]/75">
                      My work has been featured in [Forbes, TechCrunch] and I've helped teams at
                      [Company Name, e.g., Salesforce] build their AI strategies. I've distilled
                      everything I've learned into this single program. My success is measured by
                      your success. Let's get started.
                    </p>
                    <p className="mt-5 text-sm font-semibold text-[#f2f1ee]">240K+ Followers</p>
                  </div>
                </div>
                <p className="mt-8 text-center text-xs uppercase tracking-[0.14em] text-[#f2f1ee]/40">
                  As Featured On
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Join Our Community */}
        <section className="px-5 pb-24 md:px-8">
          <Reveal className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold leading-[1.02] tracking-[-0.035em] md:text-6xl">
              Join an Exclusive Network of AI Innovators
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#f2f1ee]/70">
              Join our private community to access discussions, job opportunities, and insights you
              won't find on Twitter or any public forum.
            </p>
            <a
              href="#"
              className="mt-8 inline-block rounded-full bg-[#ff6f00] px-6 py-3 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Join Our Community — It's Free
            </a>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto mt-12 max-w-4xl text-center">
            <h2 className="text-2xl font-semibold text-[#f2f1ee]">Our grads work here:</h2>
            <p className="mt-2 text-sm uppercase tracking-[0.14em] text-[#f2f1ee]/50">
              Top AI Companies
            </p>
          </Reveal>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-5 pb-24 md:px-8">
          <div className="mx-auto max-w-3xl">
            <Reveal className="text-center">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.14em] text-[#f2f1ee]/50">
                FAQ
              </p>
              <h2 className="text-4xl font-bold leading-[1.02] tracking-[-0.035em] md:text-6xl">
                Frequently Asked Questions
              </h2>
            </Reveal>
            <div className="mt-12 space-y-3">
              {FAQS.map((f, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="text-[15px] font-medium text-[#f2f1ee]">{f.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#ff6f00] transition-transform ${
                          openFaq === i ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === i && (
                      <div className="px-6 pb-5 text-[15px] leading-relaxed text-[#f2f1ee]/70">
                        {f.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="mt-10 text-center">
              <p className="text-[#f2f1ee]/70">
                Still got questions? Reach out, we're here to help
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href="#contact"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-[15px] font-medium text-[#f2f1ee] transition-colors hover:bg-white/10"
                >
                  Reach out to us
                </a>
                <a
                  href="#pricing"
                  className="rounded-full bg-[#ff6f00] px-6 py-3 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
                >
                  Get this template
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-5 pb-24 md:px-8">
          <Reveal className="mx-auto max-w-5xl">
            <div className="rounded-[2.5rem] border border-[#ff6f00]/30 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] p-10 text-center md:p-16">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#ff6f00]">
                Registrations Ongoing!
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-[1.02] tracking-[-0.035em] md:text-6xl">
                Enroll Now & Get Instant Access for $497
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg text-[#f2f1ee]/70">
                Graduates report promotions, raises, or new opportunities within 3 months.
              </p>
              <p className="mt-3 text-sm text-[#f2f1ee]/50">
                2k+ professionals are already ahead of you
              </p>
              <a
                href="#pricing"
                className="mt-8 inline-block rounded-full bg-[#ff6f00] px-8 py-4 text-base font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Enroll Today — Save $169
              </a>
              <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-[#f2f1ee]/60">
                {ENROLL_FEATURES.map((f) => (
                  <span key={f}>{f}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="border-t border-white/10 px-5 py-14 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-1">
              <p className="text-lg font-semibold text-[#f2f1ee]">
                Learn the skill that turns everyday AI into extraordinary results.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f2f1ee]/50">
                Links
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#f2f1ee]/70">
                <li>
                  <a href="#curriculum" className="hover:text-[#ff6f00]">
                    Curriculum
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#ff6f00]">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-[#ff6f00]">
                    Testimonials
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#ff6f00]">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#ff6f00]">
                    Contact us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f2f1ee]/50">
                Others
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#f2f1ee]/70">
                <li>
                  <a href="/terms" className="hover:text-[#ff6f00]">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="hover:text-[#ff6f00]">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#ff6f00]">
                    404
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f2f1ee]/50">
                Contact
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[#f2f1ee]/70">
                <li>
                  <p className="text-[#f2f1ee]">help@mindly.com</p>
                  <p className="text-xs text-[#f2f1ee]/50">For all your questions</p>
                  <p className="text-xs text-[#f2f1ee]/50">+1 (464) 7315-0235</p>
                  <p className="text-xs text-[#f2f1ee]/50">9am-8pm ET, Mon-Thu</p>
                  <p className="text-xs text-[#f2f1ee]/50">9am-6pm ET, Fri-Sun</p>
                </li>
                <li>
                  <p className="text-[#f2f1ee]">press@mindly.com</p>
                  <p className="text-xs text-[#f2f1ee]/50">For all media inquiries</p>
                </li>
                <li>
                  <p className="text-[#f2f1ee]">1509 Capitol Street</p>
                  <p className="text-xs text-[#f2f1ee]/50">Suit #1092B, Kansas MS 10921</p>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-[#f2f1ee]/40">
            © 2026 Mindly. All Rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
