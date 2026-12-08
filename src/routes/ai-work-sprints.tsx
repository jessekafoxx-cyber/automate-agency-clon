import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, IMG, SITE_ORIGIN } from "@/lib/site-content";

const TITLE = "AI Work Sprints: Finish a Launch Project with AI";
const DESCRIPTION =
  "Bring us a project you want finished — a sales page, a batch of AI spokesperson videos, an onboarding flow. We build it with AI and hand it over, scoped and priced before work begins.";

export const Route = createFileRoute("/ai-work-sprints")({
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
  component: AiWorkSprintsPage,
});

const AVATARS = [
  { src: IMG.jonathan, alt: "Jonathan Herps" },
  { src: IMG.matt, alt: "Matt Knight" },
  { src: IMG.alex, alt: "Alex Ryan Coulson" },
];

const HEARD = [
  "I'm ready to launch my agency. I need something I can actually send a prospect.",
  "The product is finished. The sales page is still in a Google Doc.",
  "I need new videos to promote this offer. I don't want to film every week.",
];

const TABLE = [
  {
    monday:
      "“I need to explain what I’m selling.” Your service is outlined in your notes, or your product is finished but has no sales page.",
    friday:
      "A page you can send to a buyer. Prospects can see what your agency delivers and book a call. Product buyers can see what’s included and go straight to checkout.",
  },
  {
    monday:
      "“I need to get this in front of people.” You have a few prospects in mind or an audience waiting to hear about the launch.",
    friday:
      "A campaign ready to send. Your agency has a pitch and follow-up for its first prospects. Your product has a launch email and promotional content built around the offer.",
  },
  {
    monday:
      "“I need to know what happens when someone says yes.” Booking, payment, and next steps still need connecting.",
    friday:
      "A tested handoff. A new client gets their intake form and kickoff details. A product buyer gets their confirmation and delivery instructions.",
  },
];

const STEPS = [
  {
    title: "Show us what finished looks like.",
    body: "“I need a page I can send after a sales call” gives us a clear place to start. We agree on what the buyer should see, what they should do next, and what you need delivered.",
  },
  {
    title: "Put your offer and our frameworks to work.",
    body: "We use your product details, examples, and customer questions to guide the work. A reusable AI skill can turn a product demo into promo scripts. A marketing automation can send the right message when someone buys.",
  },
  {
    title: "Run it with your team or have us manage it.",
    body: "We test the setup with a real use case. Your team gets the finished project and a walkthrough, or your AI Operations Manager takes over production, review, and ongoing updates.",
  },
];

const JOBS = [
  {
    title: "Web design and sales pages",
    body: "Give prospects a place to understand your offer, see your work, and book or buy.",
  },
  {
    title: "AI content creation",
    body: "Turn your expertise or product demo into short videos, spokesperson ads, and promotional emails.",
  },
  {
    title: "Product and service launches",
    body: "Get the page, creative, email, and checkout ready around one launch date.",
  },
  {
    title: "Customer onboarding flow",
    body: "Send access, collect intake details, and flag anything missing before delivery begins.",
  },
  {
    title: "Creative testing",
    body: "Develop fresh angles from buyer questions and produce variations you can test.",
  },
  {
    title: "A reusable AI skill",
    body: "A setup your team can run again with the next offer, recording, or group of customers.",
  },
];

const FITS = [
  "You can point to one project you need ready for launch",
  "You have a date in mind and want a finish line",
  "Someone on your team can own it once it’s built",
];

const NOT_FITS = [
  "You need someone to own this every week",
  "You don’t have one project — you have ongoing work",
  "You’d rather hand over the recurring work entirely",
];

const FAQS = [
  {
    q: "What is an AI Work Sprint?",
    a: "A scoped project with a defined deliverable, timeline, and price. We agree on all three before any work starts, then use AI to build it, test it, and hand it over.",
  },
  {
    q: "What can a Sprint finish?",
    a: "A sales page, a batch of AI spokesperson videos, a customer onboarding flow, a launch campaign, or a custom AI skill your team can run again. If it has a finish line, it can be a Sprint.",
  },
  {
    q: "How much does a Sprint cost?",
    a: "Pricing depends on the job, the tools involved, and who will manage it. We agree on the scope and price before work begins.",
  },
  {
    q: "Can my team run what you build?",
    a: "Yes. When the project includes a reusable skill or setup, we walk your team through running it with the next offer, recording, or group of customers.",
  },
  {
    q: "How fast can it happen?",
    a: "Many sprints run Monday to Friday around one launch date. You choose the finish line before the Sprint starts.",
  },
  {
    q: "What if I need ongoing work after the Sprint?",
    a: "Move to an AI Operations Manager. They take over the recurring work — producing creative, following up, and reporting — so the launch keeps running.",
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
            Bring us a project you want{" "}
            <span className="relative inline-block">
              finished.
              <Scribble variant="circle" />
            </span>
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            An AI Work Sprint gives one project a finish line. Tell us what you need ready for
            launch and the date you need it. We use AI to build it, test it, and hand it over to
            your team — or run it for you.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={CALENDLY_URL}
              className="rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              Scope a Sprint
            </a>
            <a
              href={`${SITE_ORIGIN}/ai-operations-manager`}
              className="px-3 py-3.5 font-semibold text-foreground underline underline-offset-4"
            >
              Compare with the Operations Manager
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
            <p className="text-sm text-muted-foreground">Owners who launched with a Sprint</p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li>
              <span className="font-semibold text-foreground">One</span> project, one finish line
            </li>
            <li>
              Price agreed <span className="font-semibold text-foreground">before</span> work begins
            </li>
            <li>
              <span className="font-semibold text-foreground">Tested</span> before handoff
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
      <p className="mt-8 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.03em]">
        Pricing agreed before work begins
      </p>
      <p className="mt-5 text-lg leading-relaxed opacity-95">
        We scope the deliverable, timeline, and price together — then start. No surprise invoices
        after the work is done.
      </p>
      <a
        href={CALENDLY_URL}
        className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        Scope a Sprint
      </a>
      <p className="mt-4 text-center text-sm opacity-90">
        A short call to define the project and the date you need it.
      </p>
    </div>
  );
}

function Recognise() {
  return (
    <section className={SECTION}>
      <h2 className={`${H2} max-w-3xl`}>
        If any of this sounds familiar, a Sprint is built for you.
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
        Most owners we meet already know what needs to happen. What’s missing is a finish line —
        someone who takes the project, builds it with AI, and hands it back ready to use.
      </p>
    </section>
  );
}

function MondayFriday() {
  return (
    <section className={SECTION}>
      <h2 className={`${H2} max-w-3xl`}>
        Pick a launch date on Monday.{" "}
        <span className="relative inline-block">
          See what can be ready by Friday.
          <Scribble />
        </span>
      </h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        For a solo agency, the goal might be making your first pitch. For a new product, it might be
        taking your first order. Here’s how the same Monday-to-Friday sprint can work for either
        launch.
      </p>
      <div className="mt-12 overflow-hidden rounded-[28px] border border-border">
        <div className="grid bg-muted text-sm font-bold text-foreground md:grid-cols-2">
          <p className="px-6 py-4">Monday · What’s on your list</p>
          <p className="px-6 py-4">Friday · What’s ready to use</p>
        </div>
        {TABLE.map((row) => (
          <div key={row.monday} className="grid border-t border-border md:grid-cols-2">
            <p className="px-6 py-6 leading-relaxed text-muted-foreground">{row.monday}</p>
            <p className="border-t border-border px-6 py-6 leading-relaxed text-foreground md:border-l md:border-t-0">
              {row.friday}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        You choose the finish line before the Sprint starts. That might be one of these jobs or a
        launch that brings several together.
      </p>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className={SECTION}>
      <h3 className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
        Start with the job. Build the AI setup around it.
      </h3>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <div key={s.title} className="rounded-3xl border border-border bg-background p-7">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-foreground">
              {i + 1}
            </span>
            <h4 className="mt-6 text-xl font-bold text-foreground">{s.title}</h4>
            <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Jobs() {
  return (
    <section className={SECTION}>
      <h2 className={`${H2} max-w-3xl`}>What a Sprint can finish.</h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Each one is a project with a clear deliverable you can put to work.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {JOBS.map((j) => (
          <div key={j.title} className="rounded-2xl bg-cream p-6">
            <h3 className="font-bold text-foreground">{j.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{j.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function RightFit() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>Is a Sprint right for you?</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] border-2 border-ink p-9">
          <h3 className="text-2xl font-bold text-foreground">A Sprint suits you if</h3>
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
          <h3 className="text-2xl font-bold text-foreground">Choose an Operations Manager if</h3>
          <ul className="mt-6 space-y-4">
            {NOT_FITS.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-foreground">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href={`${SITE_ORIGIN}/ai-operations-manager`}
            className="mt-auto w-fit pt-8 font-semibold text-foreground underline underline-offset-4"
          >
            See the AI Operations Manager
          </a>
        </div>
      </div>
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
          What’s the first project you want finished?
        </h2>
        <p className="mt-5 max-w-xl text-lg opacity-80">
          Bring the offer you’re getting ready to launch and the date you need it. We’ll scope it
          together and agree the price before work begins.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <a
            href={CALENDLY_URL}
            className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
          >
            Scope a Sprint
          </a>
          <a href={`${SITE_ORIGIN}/pricing`} className="font-semibold underline underline-offset-4">
            See pricing
          </a>
        </div>
      </div>
    </section>
  );
}

function SprintStickyBar() {
  return (
    <div className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-4 rounded-full bg-ink px-5 py-3 text-sm text-primary-foreground shadow-xl">
      <span className="font-medium">One project. One finish line.</span>
      <a
        href={CALENDLY_URL}
        className="rounded-full bg-brand px-4 py-1.5 font-semibold text-brand-foreground"
      >
        Scope a Sprint
      </a>
    </div>
  );
}

function AiWorkSprintsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Recognise />
        <MondayFriday />
        <HowItWorks />
        <Jobs />
        <RightFit />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <SprintStickyBar />
    </div>
  );
}
