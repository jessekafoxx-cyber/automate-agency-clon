import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, IMG, SITE_ORIGIN } from "@/lib/site-content";

const LAB_GUIDE_URL =
  "https://docs.google.com/document/d/1BCwkEECimVFJpkwuu1U-pNul1mN9G4DGigPO2HDNcCk/";
const TITLE = "Automation Lab: Build Your Own AI Team in Six Weeks";
const DESCRIPTION =
  "A six-week live program where we build AI tools inside your business alongside you. $335 USD a week for six weeks, then $250 USD a week. Cancel anytime.";

export const Route = createFileRoute("/automation-lab")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AutomationLabPage,
});

const AVATARS = [
  { src: IMG.jonathan, alt: "Jonathan Herps" },
  { src: IMG.matt, alt: "Matt Knight" },
  { src: IMG.alex, alt: "Alex Ryan Coulson" },
];

const HEARD = [
  "There are too many tools and no clear plan.",
  "I can't tell if the tools are the problem or if it's me.",
  "I don't know which piece to set up first.",
];

const STEPS = [
  {
    title: "Weeks 1 to 6",
    body: "One live group call each week. Every week we build a new AI helper with you, inside your own business.",
  },
  {
    title: "After that",
    body: "A weekly live call to add more helpers, shaped around what your business needs next.",
  },
  {
    title: "As AI changes",
    body: "AI moves quickly. We flag what matters and help you stay current.",
  },
];

const HELPERS = [
  {
    title: "An inbox and calendar assistant",
    body: "Sorts your email, drafts replies and gives you a short briefing each morning.",
  },
  { title: "A writer", body: "Drafts posts, emails and newsletters in your own voice." },
  { title: "A designer", body: "Graphics, PDFs and slide decks that match your brand." },
  {
    title: "A media buyer",
    body: "Sets up your Meta and Google ads, monitors them and adjusts as needed.",
  },
  {
    title: "An SEO specialist",
    body: "Helps your business show up in Google and in AI assistant answers.",
  },
  { title: "A video editor", body: "Record once and get edited, captioned clips back." },
  {
    title: "A numbers analyst",
    body: "Explains what changed in your figures, so you don't have to dig.",
  },
];

const FITS = [
  "You want to own your setup instead of renting ours",
  "You believe AI will shape the future of your business",
  "You're happy to learn with an expert beside you",
  "You want your team to be able to run it too",
];

const NOT_FITS = [
  "You don't have time to learn this yourself",
  "You need it working now, not in six weeks",
  "You'd rather work with a person than a computer",
];

const TOOLS = [
  "ActiveCampaign",
  "Keap",
  "Kajabi",
  "WordPress",
  "HubSpot",
  "Mailchimp",
  "Stripe",
  "Calendly",
  "Webflow",
  "Kit",
];

const FAQS = [
  {
    q: "What is the Automation Lab?",
    a: "It's a hands-on program where we set up AI inside your small business, with you. It begins with six weekly live calls. Each week we build a new AI helper and show you how to run it. After that, a weekly call adds more.",
  },
  {
    q: "I'm not technical. Can I still do this?",
    a: "Yes. All you need is some experience with a tool like ChatGPT. We build each helper with you on the call, one step at a time.",
  },
  {
    q: "I've started courses before and never finished them.",
    a: "There's no pile of lessons to get through. On each call you finish a working AI helper for your own business, and we're there when you get stuck.",
  },
  {
    q: "What do I need before I start?",
    a: "An account with an AI tool such as Claude or ChatGPT. We'll help you get it ready on your first call.",
  },
  {
    q: "Can someone else on my team join?",
    a: "Yes. Bring along the person who will run it day to day.",
  },
  {
    q: "What does the Automation Lab cost?",
    a: "$335 USD a week for the first six weeks, then $250 USD a week. You can cancel at any time.",
  },
  {
    q: "What if I decide to hand it over later?",
    a: "You can switch. Start in the Lab and move to a Business Manager if you'd rather not run things yourself.",
  },
];

const H2 =
  "text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground";
const SECTION = "mx-auto max-w-[1200px] px-6 py-24";

function Hero() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-20 pt-6 md:pt-10">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="text-[clamp(2.9rem,6vw,5.2rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-foreground">
            Get your own AI team running in{" "}
            <span className="relative inline-block">
              six weeks.
              <Scribble variant="circle" />
            </span>{" "}
            We build it{" "}
            <span className="relative inline-block">
              with you.
              <Scribble />
            </span>
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            One live call a week. Each week we build a new AI helper inside your business and show
            you how to run it. You learn to drive it yourself, without having to become a
            specialist.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={LAB_GUIDE_URL}
              className="rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              See how the Lab works
            </a>
            <a
              href={CALENDLY_URL}
              className="px-3 py-3.5 font-semibold text-foreground underline underline-offset-4"
            >
              Book a call first
            </a>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-2">
              {AVATARS.map((a) => (
                <img
                  key={a.alt}
                  src={a.src}
                  alt={a.alt}
                  loading="lazy"
                  className="h-9 w-9 rounded-full border-2 border-background object-cover"
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">Owners already running their own AI</p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li>
              Our pick for <span className="font-semibold text-foreground">most owners</span>
            </li>
            <li>
              <span className="font-semibold text-foreground">Cancel</span> anytime
            </li>
            <li>
              <span className="font-semibold text-foreground">Two-week</span> money-back guarantee
            </li>
          </ul>
        </div>

        <PriceCard />
      </div>
    </section>
  );
}

function PriceCard() {
  return (
    <div className="flex flex-col rounded-[28px] bg-brand p-9 text-brand-foreground">
      <span className="w-fit rounded-full bg-background/20 px-3.5 py-1.5 text-xs font-semibold">
        Prices in USD
      </span>
      <p className="mt-8 flex flex-wrap items-baseline gap-x-3 font-extrabold leading-none">
        <span className="text-[clamp(3.5rem,6vw,5rem)] tracking-[-0.03em]">$335</span>
        <span className="text-xl font-bold">a week for six weeks</span>
      </p>
      <p className="mt-5 text-lg leading-relaxed opacity-95">
        Then it drops to $250 USD a week. Cancel anytime.
      </p>
      <a
        href={LAB_GUIDE_URL}
        className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        See how the Lab works
      </a>
      <p className="mt-4 text-center text-sm opacity-90">
        Check the next start date and how to join.
      </p>
    </div>
  );
}

function Recognise() {
  return (
    <section className={SECTION}>
      <h2 className={`${H2} max-w-3xl`}>
        If any of this sounds familiar, the Lab is built for you.
      </h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {HEARD.map((line) => (
          <p
            key={line}
            className="rounded-[24px] border border-border bg-background p-7 text-xl font-semibold leading-snug text-foreground"
          >
            &ldquo;{line}&rdquo;
          </p>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Most owners we meet have already tried the tools, and the tools do work. What's usually
        missing is a setup built around your business, and someone beside you who has done it
        before.
      </p>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>How it works.</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <div key={s.title} className="rounded-[24px] border border-border bg-background p-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-foreground">
              {i + 1}
            </span>
            <h3 className="mt-6 text-xl font-bold text-foreground">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AiEmployees() {
  return (
    <section className={SECTION}>
      <h2 className={`${H2} max-w-3xl`}>Examples of the AI helpers we build with you.</h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Each one takes on work you'd otherwise pay someone to do.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {HELPERS.map((h) => (
          <div key={h.title} className="rounded-2xl bg-cream p-6">
            <h3 className="font-bold text-foreground">{h.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>What members say.</h2>
      <figure className="mt-12 rounded-[32px] bg-cream p-8 md:p-14">
        <blockquote className="max-w-4xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-foreground">
          &ldquo;I gave it ownership of our ads and it stayed on top of them. Some days we're
          getting 25 leads.&rdquo;
        </blockquote>
        <figcaption className="mt-10 flex items-center gap-4">
          <img
            src={IMG.alex}
            alt="Alex Ryan Coulson"
            loading="lazy"
            className="h-14 w-14 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-foreground">Alex Ryan Coulson</p>
            <p className="text-sm text-muted-foreground">
              Amazon business coach, on his AI media buyer
            </p>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}

function RightFit() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>Is it right for you?</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] border-2 border-ink p-9">
          <h3 className="text-2xl font-bold text-foreground">The Lab suits you if</h3>
          <ul className="mt-6 space-y-4">
            {FITS.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-foreground">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col rounded-[28px] bg-cream p-9">
          <h3 className="text-2xl font-bold text-foreground">Choose a Business Manager if</h3>
          <ul className="mt-6 space-y-4">
            {NOT_FITS.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-foreground">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href={`${SITE_ORIGIN}/business-manager`}
            className="mt-auto w-fit pt-8 font-semibold text-foreground underline underline-offset-4"
          >
            See the Business Manager
          </a>
        </div>
      </div>
    </section>
  );
}

function Promise() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24">
      <div className="rounded-[28px] border-l-[6px] border-brand bg-cream px-8 py-14 md:px-16">
        <h2 className="max-w-3xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold leading-tight tracking-[-0.02em] text-foreground">
          Our guarantee: come to the calls and do the work for two weeks. If it isn't useful to you,
          we refund your money.
        </h2>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>Works with the tools you already use.</h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Your AI helpers connect to the software your business already runs on.
      </p>
      <ul className="mt-10 flex flex-wrap gap-3">
        {TOOLS.map((t) => (
          <li
            key={t}
            className="rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-muted-foreground"
          >
            {t}
          </li>
        ))}
      </ul>
      <a
        href={`${SITE_ORIGIN}/compare/chatgpt`}
        className="mt-10 inline-block font-semibold text-foreground underline underline-offset-4"
      >
        Why not just use ChatGPT on my own?
      </a>
    </section>
  );
}

function Faq() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>Common questions.</h2>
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
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24">
      <div className="rounded-[32px] bg-ink px-8 py-16 text-primary-foreground md:px-16">
        <h2 className="max-w-2xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
          Review the full offer, then decide.
        </h2>
        <p className="mt-5 max-w-xl text-lg opacity-80">
          Check the next start date, what happens each week and how to join.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <a
            href={LAB_GUIDE_URL}
            className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
          >
            See how the Lab works
          </a>
          <a href={CALENDLY_URL} className="font-semibold underline underline-offset-4">
            Book a call first
          </a>
        </div>
      </div>
    </section>
  );
}

function LabStickyBar() {
  return (
    <div className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-4 rounded-full bg-ink px-5 py-3 text-sm text-primary-foreground shadow-xl">
      <span className="font-medium">From $250 USD a week</span>
      <a
        href={LAB_GUIDE_URL}
        className="rounded-full bg-brand px-4 py-1.5 font-semibold text-brand-foreground"
      >
        See how it works
      </a>
    </div>
  );
}

function AutomationLabPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Recognise />
        <HowItWorks />
        <AiEmployees />
        <Testimonial />
        <RightFit />
        <Promise />
        <Tools />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <LabStickyBar />
    </div>
  );
}
