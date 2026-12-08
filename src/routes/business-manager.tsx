import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";

const TEAM_PHOTO_URL =
  "https://vibe.filesafe.space/1796739051909256960/assets/24c5359e-d096-42c6-860a-49fa0e0c4701.webp";
const TITLE = "Business Manager: A Person Who Runs Your Marketing and Admin";
const DESCRIPTION =
  "Hand your marketing, sales and admin work to a person on our team who uses AI to get it done. $577 USD a week, with a written first-month plan.";

export const Route = createFileRoute("/business-manager")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: TEAM_PHOTO_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: TEAM_PHOTO_URL },
    ],
  }),
  component: BusinessManagerPage,
});

const HEARD = [
  "I don't have time to learn this. Just get it done.",
  "I want a real person I can call.",
  "I don't have that person in my business.",
];

const STEPS = [
  {
    title: "Agree the plan",
    body: "Tell us what you'd like off your plate. We pick what we'll take on first and put it in writing.",
  },
  {
    title: "We learn your business",
    body: "Your offers, your customers and the way you talk, so the work sounds like you.",
  },
  {
    title: "You hand the work over",
    body: "Your Business Manager gets it done, checks it and keeps it running.",
  },
];

const TAKES_ON = [
  {
    title: "Content and video",
    body: "Record once. We edit, caption and post it.",
  },
  { title: "Paid ads", body: "Meta and Google ads built, watched and adjusted." },
  {
    title: "Website and SEO",
    body: "Pages built, and set up to be found on Google and in AI assistant answers.",
  },
  { title: "Email and funnels", body: "Newsletters, follow-ups and landing pages." },
  { title: "Design", body: "Graphics, PDFs and slide decks in your brand." },
  {
    title: "YouTube and LinkedIn",
    body: "Titles, thumbnails and posting, handled.",
  },
  { title: "Sales follow-up", body: "New leads answered and chased up on time." },
  {
    title: "Back-office jobs",
    body: "The processes you'd otherwise hire a VA for, set up to run on their own.",
  },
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
    q: "What is a Business Manager?",
    a: "A Business Manager is a person on our team who takes responsibility for your marketing, sales and admin work. Think of an online business manager, backed by our AI tools and more than a decade of doing this work.",
  },
  {
    q: "Do I need to know anything about AI?",
    a: "No. You talk to your Business Manager and they handle the rest.",
  },
  {
    q: "How is this different from a virtual assistant?",
    a: "A virtual assistant completes the tasks you hand them. Your Business Manager owns the result, uses our AI tools to move faster, and has our whole team behind them.",
  },
  {
    q: "What goes into the first-month plan?",
    a: "A short list of what we'll take on first. We agree on it with you and write it down before any work starts.",
  },
  {
    q: "How much does a Business Manager cost?",
    a: "$2,500 USD a month, billed monthly. That's $577 USD a week. If we don't deliver the first-month plan, you don't pay for that month.",
  },
  {
    q: "Can I move to the Automation Lab later?",
    a: "Yes. Many owners start with a Business Manager and move to the Automation Lab once they want to run things themselves.",
  },
  {
    q: "Will my Business Manager run my inbox?",
    a: "Usually not. Most owners keep their inbox personal. Your Business Manager takes on the work around it: content, ads, your website, funnels and back-office jobs. If you want an AI assistant handling email, we set that up with you in the Automation Lab.",
  },
  {
    q: "I'm already a client. Does my plan change?",
    a: "No. Your current plan stays as it is. We'll let you know later if you'd like the option to move.",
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
            Tell{" "}
            <span className="relative inline-block">
              one person
              <Scribble variant="circle" />
            </span>{" "}
            what you need. It{" "}
            <span className="relative inline-block">
              gets done.
              <Scribble />
            </span>
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Your Business Manager is a real person on our team. They use our AI tools to get your
            work done quickly and check that it's right. One person to call when you need something,
            and one person accountable when it matters.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={CALENDLY_URL}
              className="rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              Talk to us about a Business Manager
            </a>
            <a
              href={`${SITE_ORIGIN}/automation-lab`}
              className="px-3 py-3.5 font-semibold text-foreground underline underline-offset-4"
            >
              Compare with the Automation Lab
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li>
              <span className="font-semibold text-foreground">Nothing</span> to learn
            </li>
            <li>
              Starts with a <span className="font-semibold text-foreground">written plan</span>
            </li>
            <li>
              Don't pay if we <span className="font-semibold text-foreground">miss it</span>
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
    <div className="flex flex-col rounded-[28px] bg-ink p-9 text-primary-foreground">
      <span className="w-fit rounded-full bg-background/15 px-3.5 py-1.5 text-xs font-semibold">
        Prices in USD
      </span>
      <p className="mt-8 flex flex-wrap items-baseline gap-x-3 font-extrabold leading-none">
        <span className="text-[clamp(3.5rem,6vw,5rem)] tracking-[-0.03em]">$577</span>
        <span className="text-xl font-bold">a week</span>
      </p>
      <p className="mt-5 text-lg leading-relaxed opacity-90">Billed monthly at $2,500 USD.</p>
      <a
        href={CALENDLY_URL}
        className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
      >
        Talk to us about a Business Manager
      </a>
      <p className="mt-4 text-center text-sm opacity-80">
        A short call to see if it fits. No pressure to sign up.
      </p>
    </div>
  );
}

function Recognise() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>Sound familiar?</h2>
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
        You know AI could take work off your plate. You just don't want to become the person who
        runs it. That's what we're for: our people, our setup.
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

function TakesOn() {
  return (
    <section className={SECTION}>
      <h2 className={`${H2} max-w-3xl`}>What your Business Manager takes on.</h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        The jobs you'd otherwise hand to an agency, a freelancer or a VA.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TAKES_ON.map((c) => (
          <div key={c.title} className="rounded-2xl bg-cream p-6">
            <h3 className="font-bold text-foreground">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-muted-foreground">
        Something else? Ask on the call. If we can take it on, we'll tell you. If we can't, we'll
        tell you that too.
      </p>
    </section>
  );
}

function WhyPerson() {
  return (
    <section className={SECTION}>
      <h2 className={`${H2} max-w-3xl`}>Why a person, when AI does the work?</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] border-2 border-ink p-9">
          <h3 className="text-2xl font-bold text-foreground">
            AI is fast. It still needs someone in charge.
          </h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Someone has to brief it, check what it produces and fix it when it's wrong. On your own,
            that someone is you. With a Business Manager, it's them.
          </p>
        </div>
        <div className="rounded-[28px] bg-cream p-9">
          <h3 className="text-2xl font-bold text-foreground">They don't start from scratch.</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Your Business Manager uses the same tools and methods we teach in the Automation Lab,
            built on years of work for small businesses.
          </p>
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
          Our promise: we agree a first-month plan with you. If we don't deliver it, you don't pay
          for that month.
        </h2>
      </div>
    </section>
  );
}

function TeamPhoto() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>Meet the team behind your work.</h2>
      <figure className="mt-12 overflow-hidden rounded-[32px] bg-cream">
        <img
          src={TEAM_PHOTO_URL}
          alt="The Automation Agency team on a video call"
          loading="lazy"
          className="h-auto w-full object-cover"
        />
      </figure>
    </section>
  );
}

function Tools() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>Works with the tools you already use.</h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        We've worked across dozens of platforms since 2014, and we're a certified ActiveCampaign
        consultant.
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
          Tell us what you want off your plate.
        </h2>
        <p className="mt-5 max-w-xl text-lg opacity-80">
          Book a call. If a Business Manager is the right fit, we'll agree your first-month plan
          together.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <a
            href={CALENDLY_URL}
            className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
          >
            Talk to us about a Business Manager
          </a>
          <a href={`${SITE_ORIGIN}/pricing`} className="font-semibold underline underline-offset-4">
            See pricing
          </a>
        </div>
      </div>
    </section>
  );
}

function BusinessManagerStickyBar() {
  return (
    <div className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-4 rounded-full bg-ink px-5 py-3 text-sm text-primary-foreground shadow-xl">
      <span className="font-medium">$577 USD a week</span>
      <a
        href={CALENDLY_URL}
        className="rounded-full bg-brand px-4 py-1.5 font-semibold text-brand-foreground"
      >
        Book a call
      </a>
    </div>
  );
}

function BusinessManagerPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Recognise />
        <HowItWorks />
        <TakesOn />
        <WhyPerson />
        <Promise />
        <TeamPhoto />
        <Tools />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <BusinessManagerStickyBar />
    </div>
  );
}
