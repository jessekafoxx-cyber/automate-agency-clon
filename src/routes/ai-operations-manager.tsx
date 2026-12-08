import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";

const TEAM_PHOTO_URL =
  "https://vibe.filesafe.space/1796739051909256960/assets/24c5359e-d096-42c6-860a-49fa0e0c4701.webp";
const TITLE = "AI Operations Manager: An Operator Who Runs Your AI Work";
const DESCRIPTION =
  "Give an operator responsibility for an ongoing part of your business. They run the AI tools, manage production, review the output, and keep the work moving as your offers change.";

export const Route = createFileRoute("/ai-operations-manager")({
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
  component: AiOperationsManagerPage,
});

const HEARD = [
  "We’re getting leads. I need someone to own what happens after that.",
  "I can get AI to write a decent draft. I’m still the one turning it into a campaign.",
  "I need someone to own this every week.",
];

const STEPS = [
  {
    title: "Agree what they own",
    body: "Tell us the part of your marketing or operations that keeps coming back. We pick what they’ll take on first and put it in writing.",
  },
  {
    title: "Put your offer and our frameworks to work",
    body: "We connect the tools and supply your offer details, approved answers, and examples of your voice. Together we decide what runs on its own and what needs a person.",
  },
  {
    title: "They run it and bring you the decisions",
    body: "Your AI Operations Manager runs the AI tools, reviews the output, and keeps the work moving — bringing you only the decisions that need your input.",
  },
];

const TAKES_ON = [
  {
    title: "Lead follow-up",
    body: "Respond to inquiries, check in on open quotes, and bring conversations back to your team when they need a person.",
  },
  {
    title: "Client onboarding",
    body: "Send access, collect intake details, and prepare a brief before the first appointment.",
  },
  {
    title: "Marketing automation",
    body: "Connect your forms, CRM, calendar, and email so the next step happens when a customer takes action.",
  },
  {
    title: "Fresh creative each week",
    body: "Produce new spokesperson videos, posts, and promotional emails as your offers change.",
  },
  {
    title: "Follow-up email updates",
    body: "Keep sales sequences current with the next offer, price, or timing change.",
  },
  {
    title: "Campaign reporting",
    body: "See inquiries, bookings, and sales together so you know where people stop moving forward.",
  },
];

const FAQS = [
  {
    q: "What is an AI Operations Manager?",
    a: "A person on our team who owns an ongoing part of your marketing or operations. They run the AI tools, manage production, review the output, and keep the work moving as your offers change.",
  },
  {
    q: "How is this different from an AI Work Sprint?",
    a: "A Sprint finishes one project with a defined deliverable. An Operations Manager owns recurring work week to week — producing creative, following up with leads, onboarding customers, and reporting on results.",
  },
  {
    q: "Do I need to know anything about AI?",
    a: "No. You talk to your Operations Manager and they handle the rest, bringing you only the decisions that need your input.",
  },
  {
    q: "How much does it cost?",
    a: "A monthly retainer, scoped and priced before we start. We agree on the ongoing work and the monthly price together.",
  },
  {
    q: "Can I start with a Sprint?",
    a: "Yes. Many owners start with an AI Work Sprint to get a launch ready, then move to an Operations Manager to keep the work running.",
  },
  {
    q: "What if I want to run it myself?",
    a: "Explore AI Work Sprints, where we build it and hand it to your team with a walkthrough.",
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
            Give an operator responsibility for an{" "}
            <span className="relative inline-block">
              ongoing part
              <Scribble variant="circle" />
            </span>{" "}
            of your{" "}
            <span className="relative inline-block">
              business.
              <Scribble />
            </span>
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            An AI Operations Manager runs the work that keeps coming back — producing creative,
            following up with leads, onboarding customers, and reporting on results. You bring the
            decisions that need your input.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={CALENDLY_URL}
              className="rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              Talk about an Operations Manager
            </a>
            <a
              href={`${SITE_ORIGIN}/ai-work-sprints`}
              className="px-3 py-3.5 font-semibold text-foreground underline underline-offset-4"
            >
              Compare with AI Work Sprints
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li>
              <span className="font-semibold text-foreground">Nothing</span> to learn
            </li>
            <li>
              Starts with a <span className="font-semibold text-foreground">written scope</span>
            </li>
            <li>
              Don’t pay if we <span className="font-semibold text-foreground">miss it</span>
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
      <p className="mt-8 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.03em]">
        Monthly retainer agreed in advance
      </p>
      <p className="mt-5 text-lg leading-relaxed opacity-90">
        We agree the scope of the ongoing work and a monthly price before we start. No surprise
        invoices.
      </p>
      <a
        href={CALENDLY_URL}
        className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
      >
        Talk about an Operations Manager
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
        You know AI could take work off your plate. You just don’t want to become the person who
        runs it. That’s what an Operations Manager is for: our operator, our setup, running the work
        week to week.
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
      <h2 className={`${H2} max-w-3xl`}>What your Operations Manager takes on.</h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        The recurring jobs you’d otherwise hand to an agency, a freelancer, or a VA.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TAKES_ON.map((c) => (
          <div key={c.title} className="rounded-2xl bg-cream p-6">
            <h3 className="font-bold text-foreground">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-muted-foreground">
        Something else? Ask on the call. If we can take it on, we’ll tell you. If we can’t, we’ll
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
            Someone has to brief it, check what it produces, and fix it when it’s wrong. On your
            own, that someone is you. With an Operations Manager, it’s them.
          </p>
        </div>
        <div className="rounded-[28px] bg-cream p-9">
          <h3 className="text-2xl font-bold text-foreground">They don’t start from scratch.</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Your Operations Manager uses the same tools and frameworks we build in AI Work Sprints,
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
          Our promise: we agree the scope of the ongoing work with you. If we don’t deliver it, you
          don’t pay for that month.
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
          alt="The team behind the AI Operations Manager service"
          loading="lazy"
          className="h-auto w-full object-cover"
        />
      </figure>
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
          Tell us what you need owned every week.
        </h2>
        <p className="mt-5 max-w-xl text-lg opacity-80">
          Book a call. If an Operations Manager is the right fit, we’ll agree the scope of the
          ongoing work together.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <a
            href={CALENDLY_URL}
            className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
          >
            Talk about an Operations Manager
          </a>
          <a href={`${SITE_ORIGIN}/pricing`} className="font-semibold underline underline-offset-4">
            See pricing
          </a>
        </div>
      </div>
    </section>
  );
}

function OperationsManagerStickyBar() {
  return (
    <div className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-4 rounded-full bg-ink px-5 py-3 text-sm text-primary-foreground shadow-xl">
      <span className="font-medium">We run it for you</span>
      <a
        href={CALENDLY_URL}
        className="rounded-full bg-brand px-4 py-1.5 font-semibold text-brand-foreground"
      >
        Book a call
      </a>
    </div>
  );
}

function AiOperationsManagerPage() {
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
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <OperationsManagerStickyBar />
    </div>
  );
}
