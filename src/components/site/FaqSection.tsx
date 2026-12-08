import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";

const FAQS = [
  {
    q: "What does Automation Agency do?",
    a: "Automation Agency is an AI automation agency for small businesses. We set up AI to do your marketing, sales and admin work. Then we either teach you to run it, in the Automation Lab, or a person on our team runs it for you, as your Business Manager. We've done this work since 2014, for more than 1,000 businesses.",
  },
  {
    q: "Should I hire a virtual assistant or use AI?",
    a: "AI can now do a lot of what a virtual assistant does, in minutes. It still needs someone to brief it, check the work and fix it when it's wrong. If you want to be that person, the Automation Lab teaches you how. If you don't, a Business Manager does it for you.",
  },
  {
    q: "Can you set up AI so it sounds like me?",
    a: "Yes. The first thing we set up is what the AI needs to know about your business: your offers, your customers and how you talk. That is why the emails and posts it writes sound like you and not like everyone else.",
  },
  {
    q: "Is it safe to connect AI to my email and files?",
    a: "You decide what it can read and what it can do. We set it up to draft and to ask before it acts. Think of an AI employee on probation: it starts small, and you give it more as you trust it.",
  },
  {
    q: "How much does it cost?",
    a: "The Automation Lab is $335 USD a week for the first six weeks, then $250 USD a week. A Business Manager is $2,500 USD a month. The workshop is $97 USD.",
    link: { label: "See pricing in USD and AUD", href: `${SITE_ORIGIN}/pricing` },
  },
  {
    q: "Is Automation Agency legit?",
    a: "We've run since 2014 from Sydney, Australia, and have done more than 750,000 tasks for over 1,000 businesses. We're rated 4.5 on Trustpilot from 30 reviews, and ten clients have recorded video stories you can watch on our customers page.",
    link: { label: "Watch the stories", href: `${SITE_ORIGIN}/customers` },
  },
  {
    q: "Do you work with businesses outside Australia?",
    a: "Yes. We price in USD and AUD and work with owners in Australia, the United States, New Zealand and elsewhere.",
  },
];

export function FaqSection() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-6 py-24">
        <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
          Questions owners ask us.
        </h2>
        <div className="mt-12 divide-y divide-border border-y border-border">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  className="text-2xl leading-none transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                {f.a}{" "}
                {f.link ? (
                  <a
                    href={f.link.href}
                    className="font-semibold text-foreground underline underline-offset-4"
                  >
                    {f.link.label}
                  </a>
                ) : null}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <div className="rounded-[32px] bg-ink px-8 py-16 text-primary-foreground md:px-16">
          <h2 className="max-w-2xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
            Ready to get the work off your plate?
          </h2>
          <p className="mt-5 max-w-xl text-lg opacity-80">
            Pick the way that suits you, or book a call and we&apos;ll help you choose.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a
              href="#ways"
              className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              See the two ways
            </a>
            <a href={CALENDLY_URL} className="font-semibold underline underline-offset-4">
              Book a call
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
