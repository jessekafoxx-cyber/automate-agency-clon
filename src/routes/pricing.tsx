import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter, StickyBar } from "@/components/site/SiteFooter";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, IMG, SITE_ORIGIN } from "@/lib/site-content";
import { CARD, EYEBROW, H2, SECTION } from "@/components/workshop/styles";

const TITLE = "Pricing | Subtasks.ai";
const DESCRIPTION =
  "Start with a $500 Sprint Planning Call (applied to your first sprint). AI Work Sprints are $1,500 each. The AI Operations Manager starts at $3,500 per owned ops area. All prices in US dollars.";

export const Route = createFileRoute("/pricing")({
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
  component: PricingPage,
});

const AVATARS = [
  { src: IMG.david, alt: "David Jenyns" },
  { src: IMG.hana, alt: "Hana D'Amico" },
  { src: IMG.nick, alt: "Nick Fitzpatrick" },
  { src: IMG.domonique, alt: "Domonique Bertolucci" },
  { src: IMG.jonathan, alt: "Jonathan Herps" },
  { src: IMG.matt, alt: "Matt Knight" },
];

const SPRINT_STEPS = [
  {
    n: "1",
    title: "Book your Sprint Planning Call",
    price: "$500",
    note: "Applied to your first sprint",
    body: "We scope the work, agree on the deliverable, and define what counts as a finished sprint. The $500 planning fee is credited toward your first sprint — so it costs you nothing unless you move forward.",
    fallback:
      "Not ready to commit? Book a free fit call instead and we'll help you decide what makes sense.",
  },
  {
    n: "2",
    title: "Run your AI Work Sprint",
    price: "$1,500",
    note: "Per sprint",
    body: "We build the agreed deliverable with AI, test it against a real use case, and hand it off with a walkthrough. A sprint can run days or weeks depending on the task — that window is the sprint.",
    fallback:
      "Some businesses need more than one sprint. You can book additional sprints as your offers grow.",
  },
];

const SPRINT_INCLUDES = [
  "A defined deliverable, timeline, and price agreed before work starts",
  "Built with AI, then tested with a real use case before handoff",
  "A walkthrough so your team can run it with the next offer",
  "A reusable AI skill where the project calls for one",
];

const OM_AREAS = [
  {
    name: "Delivery",
    body: "Onboarding, intake, access, and the work that happens after someone pays.",
  },
  {
    name: "Traffic",
    body: "Content, ads, and promotion that keep your offers in front of buyers.",
  },
  {
    name: "Conversion",
    body: "Sales pages, follow-up, and the steps that turn interest into revenue.",
  },
];

const OM_INCLUDES = [
  "One operator on our team owning an ongoing part of your business",
  "AI tools run, reviewed, and kept current as your offers change",
  "Weekly production of creative, follow-ups, and onboarding",
  "Reporting that brings leads, bookings, and sales into one view",
];

const COMPARE = [
  {
    label: "Who runs it",
    sprint: "We build it. Your team runs it.",
    om: "We build it and run it for you.",
  },
  {
    label: "Your time",
    sprint: "Brief us on the project.",
    om: "Bring the decisions that need your input.",
  },
  {
    label: "Best for",
    sprint: "One project with a finish line.",
    om: "Work that keeps coming back.",
  },
  {
    label: "Starting price",
    sprint: "$500 planning call (credited to your first $1,500 sprint).",
    om: "$3,500 per owned ops area, per month.",
  },
];

const FAQS = [
  {
    q: "How does the Sprint Planning Call work?",
    a: "You book a $500 planning call. We scope the work, agree on the deliverable, and define the sprint. The $500 is credited toward your first sprint — so if you move forward, the planning call is effectively free. If you're not ready, you can book a free fit call instead.",
  },
  {
    q: "How long is a Work Sprint?",
    a: "A sprint can run days or weeks depending on the task chosen. That time window is the sprint — we agree on the deliverable and the deadline before work starts, and the price is $1,500 per sprint. Some businesses need more than one sprint as their offers grow.",
  },
  {
    q: "What does an owned ops area mean?",
    a: "The AI Operations Manager takes responsibility for one area of your business — delivery, traffic, or conversion. You can start with one and mix and match as needed. Each owned area starts at $3,500 per month.",
  },
  {
    q: "Can I move between the two?",
    a: "Yes. Start with an AI Work Sprint to get a launch ready, then move to an AI Operations Manager to keep the work running. Or move the other way when you're ready to run it yourself.",
  },
  {
    q: "Does my plan change if I'm already a client?",
    a: "No. Your current plan stays as it is. Later on, we'll give you the option to move to one of these.",
  },
];

function PricingPage() {
  return (
    <div className="taffy min-h-screen text-foreground">
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 md:pt-10">
          <div className="grid items-center gap-12 md:grid-cols-[1.05fr_1fr]">
            <div>
              <h1 className="text-[clamp(2.9rem,6.4vw,5.6rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-foreground">
                Clear pricing for{" "}
                <span className="relative inline-block">
                  two ways
                  <Scribble />
                </span>{" "}
                to work with us.
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
                Start with a $500 Sprint Planning Call that goes toward your first sprint, or bring
                in an AI Operations Manager to own an area of your business. Every price on this
                page is in US dollars.
              </p>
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
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">1,000+ owners</span> since 2019 ·
                  4.5 on Trustpilot
                </p>
              </div>
            </div>
            <div className="rounded-[28px] bg-cream p-8">
              <p className={EYEBROW}>How it works</p>
              <p className="mt-4 text-2xl font-bold text-foreground">
                Step one is a $500 Sprint Planning Call. It's credited toward your first $1,500
                sprint. Not ready? Book a free fit call instead.
              </p>
              <a
                href="#ways"
                className="mt-8 inline-flex rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
              >
                See the two ways
              </a>
            </div>
          </div>
        </section>

        {/* Sprint flow */}
        <section className="mx-auto max-w-[1200px] px-6 pb-10">
          <div className="grid gap-6 md:grid-cols-2">
            {SPRINT_STEPS.map((s) => (
              <div
                key={s.n}
                className="rounded-[28px] border border-border bg-background p-8 taffy-lift"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-lg font-bold text-primary-foreground">
                    {s.n}
                  </span>
                  <span className="rounded-full bg-mint/60 px-3 py-1 text-xs font-semibold text-foreground">
                    {s.note}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-bold text-foreground">{s.title}</h3>
                <p className="mt-1 text-4xl font-extrabold tracking-[-0.03em] text-foreground">
                  {s.price}
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{s.body}</p>
                <p className="mt-4 rounded-2xl bg-cream p-4 text-sm leading-relaxed text-muted-foreground">
                  {s.fallback}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="ways" className="mx-auto max-w-[1200px] scroll-mt-8 px-6 pb-24">
          <div className="grid gap-6 md:grid-cols-2">
            {/* AI Work Sprints */}
            <div className="flex flex-col rounded-[28px] bg-brand p-9 text-brand-foreground">
              <span className="w-fit rounded-full bg-[#fde047] px-3.5 py-1 text-xs font-bold text-zinc-900 shadow-xs">
                Done for you
              </span>
              <p className="mt-6 text-sm font-semibold uppercase tracking-wider opacity-90">
                We build it for you · One project, one finish line
              </p>
              <h2 className="mt-2 text-[clamp(2.5rem,4vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
                AI Work Sprints
              </h2>
              <div className="mt-8 flex items-baseline gap-3">
                <p className="text-4xl font-extrabold tracking-[-0.03em]">$1,500</p>
                <p className="text-sm font-semibold uppercase tracking-wider opacity-90">
                  per sprint
                </p>
              </div>
              <p className="mt-2 text-sm opacity-90">
                Plus a $500 Sprint Planning Call credited toward your first sprint. A sprint can run
                days or weeks depending on the task — that window is the sprint.
              </p>
              <h3 className="mt-8 text-sm font-bold uppercase tracking-wider opacity-90">
                What's included
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed opacity-95">
                {SPRINT_INCLUDES.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <p className="rounded-2xl bg-background/15 p-5 text-sm leading-relaxed">
                  <span className="font-bold">Our promise.</span> We agree the deliverable and price
                  before work starts. You know what you're paying for and when it's due.
                </p>
                <a
                  href={`${SITE_ORIGIN}/ai-work-sprints`}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  More about AI Work Sprints
                </a>
              </div>
            </div>

            {/* AI Operations Manager */}
            <div className="flex flex-col rounded-[28px] bg-ink p-9 text-primary-foreground">
              <span className="w-fit rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white/95 shadow-xs">
                Fractional COO & Business Management
              </span>
              <p className="mt-6 text-sm font-semibold uppercase tracking-wider opacity-80">
                We run it for you · Ongoing work, owned every week
              </p>
              <h2 className="mt-2 text-[clamp(2.5rem,4vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
                AI Operations Manager
              </h2>
              <div className="mt-8 flex items-baseline gap-3">
                <p className="text-4xl font-extrabold tracking-[-0.03em]">$3,500</p>
                <p className="text-sm font-semibold uppercase tracking-wider opacity-80">
                  /month · per owned ops area
                </p>
              </div>
              <p className="mt-2 text-sm opacity-80">
                Starting price. Choose the area you need owned — delivery, traffic, or conversion —
                and mix and match as your business grows.
              </p>
              {/* Owned ops areas */}
              <div className="mt-6 space-y-2">
                {OM_AREAS.map((a) => (
                  <div key={a.name} className="rounded-xl bg-white/5 px-4 py-3">
                    <p className="text-sm font-bold text-white">{a.name}</p>
                    <p className="mt-0.5 text-xs leading-relaxed opacity-75">{a.body}</p>
                  </div>
                ))}
              </div>
              <h3 className="mt-8 text-sm font-bold uppercase tracking-wider opacity-80">
                What's included
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed opacity-90">
                {OM_INCLUDES.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <p className="rounded-2xl bg-background/10 p-5 text-sm leading-relaxed">
                  <span className="font-bold">Our promise.</span> We agree the scope of the ongoing
                  work with you. If we don't deliver it, you don't pay for that month.
                </p>
                <a
                  href={`${SITE_ORIGIN}/ai-operations-manager`}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
                >
                  More about the AI Operations Manager
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>Side by side.</h2>
          <div className="mt-12 overflow-hidden rounded-[24px] border border-border">
            {COMPARE.map((row) => (
              <div
                key={row.label}
                className="grid border-t border-border first:border-t-0 md:grid-cols-[1fr_1.4fr_1.4fr]"
              >
                <p className="bg-cream p-6 font-bold text-foreground">{row.label}</p>
                <p className="p-6 text-muted-foreground">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider md:hidden">
                    AI Work Sprints
                  </span>
                  {row.sprint}
                </p>
                <p className="p-6 text-muted-foreground">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider md:hidden">
                    AI Operations Manager
                  </span>
                  {row.om}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={SECTION}>
          <p className={EYEBROW}>Start small</p>
          <h2 className={`${H2} mt-4`}>Not ready for either? Try the workshop.</h2>
          <div className="mt-8 max-w-xl rounded-[24px] border border-border bg-background p-8">
            <p className="text-2xl font-bold text-foreground">$97 USD</p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              A live workshop to map one offer from first inquiry through delivery. A low-risk way
              to see how we work before a Sprint or an Operations Manager.
            </p>
            <a
              href={`${SITE_ORIGIN}/workshop`}
              className="mt-6 inline-flex rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              See the workshop
            </a>
          </div>
        </section>

        <section className={SECTION}>
          <p className={EYEBROW}>Common questions</p>
          <h2 className={`${H2} mt-4`}>Before you choose.</h2>
          <div className="mt-12 divide-y divide-border border-y border-border">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-6">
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

        <section className={`${CARD} mx-auto mb-24 max-w-[1200px] bg-ink text-primary-foreground`}>
          <h2 className="max-w-2xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
            Not sure which one fits?
          </h2>
          <p className="mt-5 max-w-xl text-lg opacity-80">
            Book a free fit call. We'll ask what you want off your plate and tell you which way
            suits you.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a
              href={CALENDLY_URL}
              className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              Book a fit call
            </a>
            <a
              href={`${SITE_ORIGIN}/workshop`}
              className="font-semibold underline underline-offset-4"
            >
              Or try the $97 USD workshop
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
      <StickyBar />
    </div>
  );
}
