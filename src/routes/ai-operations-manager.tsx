import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, SITE_ORIGIN, IMG } from "@/lib/site-content";

const FOUNDER_URL = IMG.founder;
const TITLE = "AI Operations Manager: An Operator Who Runs Your AI Team";
const DESCRIPTION =
  "Hire me as your AI Operations Manager to oversee the work behind acquiring customers, generating sales, and delivering your offers. I manage a small team of specialized AI agents so you can move faster without managing a larger team yourself.";

export const Route = createFileRoute("/ai-operations-manager")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: FOUNDER_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: FOUNDER_URL },
    ],
  }),
  component: AiOperationsManagerPage,
});

const HEARD = [
  "I have offers I could be selling, but nobody is consistently promoting them.",
  "I could take on more clients if I had the capacity to deliver.",
  "I want to use AI across my business, but I don't have the bandwidth to figure it all out.",
];

const STEPS = [
  {
    title: "We establish priorities.",
    body: "We look at your business model, offers, revenue goals, and current capacity. Together, we determine what I'll take ownership of and establish a plan for the first 90 days.",
  },
  {
    title: "I assemble your AI team.",
    body: "I bring the specialized agents, frameworks, and automations needed to execute our plan. I connect them to your existing business and coordinate with the people already working alongside you.",
  },
  {
    title: "I run the day-to-day operations.",
    body: "I manage production, review the work, monitor performance, and make adjustments. You receive updates and requests for approval on a schedule that works for you.",
  },
];

const AREAS = [
  {
    title: "Offer development",
    body: "Productize your expertise and bring new revenue opportunities to market.",
  },
  {
    title: "Traffic and acquisition",
    body: "Manage content production, advertising, creative testing, and lead generation.",
  },
  {
    title: "Sales and conversion",
    body: "Shorten your sales cycle and manage the follow-up that turns interest into customers.",
  },
  {
    title: "Product and service launches",
    body: "Coordinate the work required to launch a new service, digital product, or community.",
  },
  {
    title: "Client fulfillment",
    body: "Oversee onboarding, production, client communication, and delivery.",
  },
  {
    title: "Business operations",
    body: "Manage your team, AI employees, recurring tasks, and performance reporting.",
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
            Give your business an{" "}
            <span className="relative inline-block">
              AI team
              <Scribble variant="circle" />
            </span>{" "}
            and an experienced{" "}
            <span className="relative inline-block">
              operator
              <Scribble />
            </span>{" "}
            to run it.
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Hire me as your AI Operations Manager to oversee the work behind acquiring customers,
            generating sales, and delivering your offers. I manage a small team of specialized AI
            agents to help you move faster without taking on the responsibility of managing a larger
            team yourself.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={CALENDLY_URL}
              className="rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              Talk to me about your business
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
              <span className="font-semibold text-foreground">One</span> dedicated AI operator
            </li>
            <li>
              A team of <span className="font-semibold text-foreground">AI specialists</span>
            </li>
            <li>
              A written <span className="font-semibold text-foreground">90-day</span> execution plan
            </li>
            <li>
              Ongoing <span className="font-semibold text-foreground">production</span>, management,
              and reporting
            </li>
          </ul>
        </div>

        <FounderCard />
      </div>
    </section>
  );
}

function FounderCard() {
  return (
    <div className="flex flex-col overflow-hidden rounded-[28px] border border-border bg-background shadow-[0_30px_80px_-30px_oklch(0.16_0.005_260/0.18)]">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
        <img
          src={FOUNDER_URL}
          alt="Jesseka Foxx, Founder of Subtasks.ai and AI Operations Manager"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-1 p-7">
        <p className="text-lg font-bold text-foreground">Jesseka Foxx</p>
        <p className="text-sm text-muted-foreground">
          Founder of Subtasks.ai · Fractional COO · AI Operations Manager
        </p>
        <a
          href={CALENDLY_URL}
          className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
        >
          Book a Call
        </a>
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Let's talk about what you're selling and where you need support.
        </p>
      </div>
    </div>
  );
}

function Recognise() {
  return (
    <section className={SECTION}>
      <h2 className={`${H2} max-w-3xl`}>
        You have more opportunities than you have capacity to execute.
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
        You know AI could help you operate differently. You'd rather have someone who understands
        your business take responsibility for putting it to work.
      </p>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>
        You set the direction.{" "}
        <span className="font-serif italic font-normal">I manage the execution.</span>
      </h2>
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

function Areas() {
  return (
    <section className={SECTION}>
      <h2 className={`${H2} max-w-3xl`}>
        Put AI to work across the parts of your business that generate revenue.
      </h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        The responsibilities you'd typically distribute across multiple hires, contractors, and
        service providers.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AREAS.map((c) => (
          <div key={c.title} className="rounded-2xl bg-cream p-6">
            <h3 className="font-bold text-foreground">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-muted-foreground">
        Have something else in mind?{" "}
        <a
          href={CALENDLY_URL}
          className="font-semibold text-foreground underline underline-offset-4"
        >
          Let's talk through it.
        </a>
      </p>
    </section>
  );
}

function WhyHuman() {
  return (
    <section className={SECTION}>
      <h2 className={`${H2} max-w-3xl`}>
        AI moves fast. You still need a <span className="font-serif italic font-normal">human</span>{" "}
        running the business.
      </h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] border-2 border-ink p-9">
          <h3 className="text-2xl font-bold text-foreground">
            Someone has to know what good work looks like.
          </h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            AI can produce creative, build pages, write copy, and analyze performance in a fraction
            of the time. Someone still needs to determine what to produce, evaluate the quality, and
            decide whether the work is contributing to your business goals.
          </p>
          <p className="mt-4 font-semibold text-foreground">That's my responsibility.</p>
        </div>
        <div className="rounded-[28px] bg-cream p-9">
          <h3 className="text-2xl font-bold text-foreground">
            Someone has to know what to do next.
          </h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            If an offer isn't converting, producing more content might be the last thing you need.
            It could be your positioning, your sales process, your pricing, or the offer itself.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            I bring the experience to investigate what's happening and direct the AI team
            accordingly. You get the speed of AI with the judgment, experience, and accountability
            of an operations manager.
          </p>
        </div>
      </div>
    </section>
  );
}

function FounderBio() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>I've managed the work I now manage with AI.</h2>
      <div className="mt-12 grid items-start gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <figure className="overflow-hidden rounded-[28px] bg-cream">
          <img
            src={FOUNDER_URL}
            alt="Jesseka Foxx, Founder of Subtasks.ai"
            loading="lazy"
            className="h-auto w-full object-cover"
          />
          <figcaption className="p-6 text-sm text-muted-foreground">
            <p className="font-bold text-foreground">Jesseka Foxx</p>
            <p>Founder of Subtasks.ai · Fractional COO · AI Operations Manager</p>
          </figcaption>
        </figure>
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            I've spent years working behind the scenes of agencies, coaching companies, and digital
            businesses, helping founders figure out how to sell more of what they offer and deliver
            it profitably.
          </p>
          <p>
            I've managed creative teams, overseen digital product launches, supported advertising
            campaigns generating millions in conversion value, and managed operations for
            communities serving thousands of customers.
          </p>
          <p>
            And honestly, I've become increasingly interested in how much of a business you can run
            with one experienced operator and a small team of AI employees.
          </p>
          <p>
            I believe you should be able to build a profitable agency, launch new offers, and serve
            more clients without every increase in revenue coming with another hire, another
            meeting, or more demands on your time.
          </p>
          <p>
            That's the kind of business I'm building for myself through Subtasks.ai, and it's the
            kind of business I help my clients build and operate.
          </p>
          <p>
            Today, I use AI to help business owners accomplish more of that work with fewer people,
            shorter production timelines, and less day-to-day involvement from the founder.
          </p>
          <p>
            <a
              href={`${SITE_ORIGIN}/about`}
              className="font-semibold text-foreground underline underline-offset-4"
            >
              More about me →
            </a>
          </p>
        </div>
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
          Book a call. If an Operations Manager is the right fit, we'll agree the scope of the
          ongoing work together.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <a
            href={CALENDLY_URL}
            className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
          >
            Talk to me about your business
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
    <div className="taffy min-h-screen text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Recognise />
        <HowItWorks />
        <Areas />
        <WhyHuman />
        <FounderBio />
        <FinalCta />
      </main>
      <SiteFooter />
      <OperationsManagerStickyBar />
    </div>
  );
}
