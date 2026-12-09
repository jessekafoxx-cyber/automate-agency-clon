import { Link } from "@tanstack/react-router";

const QUOTES = [
  "I can explain the offer on a call. I just haven’t turned it into content.",
  "We paid for leads. I don’t know who followed up.",
  "Every launch, I’m the one checking the links and rewriting the emails.",
  "The client filled out the form. Now I have to read it all before our call.",
  "I’d use AI. I just don’t want another tool I have to manage.",
];

const STEPS = [
  {
    day: "Mon",
    title: "Show us what finished looks like.",
    body: "We agree on what the buyer should see, what they should do next, and what you need delivered.",
  },
  {
    day: "Tue",
    title: "Put your offer and our frameworks to work.",
    body: "We use your product details, examples, and customer questions to guide the work.",
  },
  {
    day: "Thu",
    title: "Test it on a real use case.",
    body: "We run the setup against real material before anything goes live, so every handoff is checked.",
  },
  {
    day: "Fri",
    title: "Hand it over, ready to use.",
    body: "Your team gets the finished project and a walkthrough, or your AI Operations Manager takes over.",
  },
];

const OFFERS = [
  {
    to: "/ai-work-sprints" as const,
    badge: "Done for you",
    name: "AI Work Sprints",
    lead: "We build it for you.",
    body: "Bring us a project you want finished. That could be a service page, a batch of AI spokesperson videos, a customer onboarding flow, or a custom AI skill your team can use again.",
    fit: "“Here’s what I need ready for launch.”",
    cta: "Explore AI Work Sprints →",
    featured: false,
  },
  {
    to: "/ai-operations-manager" as const,
    badge: "Fractional COO & Business Management",
    name: "AI Operations Manager",
    lead: "We run it for you.",
    body: "An operator takes responsibility for an ongoing part of your business. They run the AI tools, manage production, review the output, and keep the work moving as your offers change.",
    fit: "“I need someone to own this every week.”",
    cta: "Explore the AI Operations Manager →",
    featured: true,
  },
];

const ON_BUSINESS = [
  [
    "Web design and sales pages",
    "Give prospects a place to understand your offer, see your work, and book or buy.",
  ],
  [
    "AI content creation",
    "Turn your expertise or product demo into short videos, spokesperson ads, and promotional emails.",
  ],
  [
    "Product and service launches",
    "Get the page, creative, email, and checkout ready around one launch date.",
  ],
  [
    "Creative testing",
    "Develop fresh angles from buyer questions and produce variations you can test.",
  ],
];

const IN_BUSINESS = [
  [
    "Lead follow-up",
    "Respond to inquiries, check in on open quotes, and bring conversations back to your team when they need a person.",
  ],
  [
    "Client onboarding",
    "Send access, collect intake details, and prepare a brief before the first appointment.",
  ],
  [
    "Marketing automation",
    "Connect your forms, CRM, calendar, and email so the next step happens when a customer takes action.",
  ],
  [
    "Campaign reporting",
    "See inquiries, bookings, and sales together so you know where people stop moving forward.",
  ],
];

export function HomeProblem() {
  return (
    <section className="bg-cream font-body text-ink">
      <div className="mx-auto max-w-[1280px] px-6 py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          The problem
        </p>
        <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] tracking-[-0.02em]">
          The work keeps <em>coming back</em> to you.
        </h2>
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {QUOTES.map((q, i) => (
            <figure
              key={q}
              className={`flex flex-col justify-between rounded-3xl border border-ink/10 p-8 ${
                i === 0 ? "bg-ink text-cream" : "bg-background"
              }`}
            >
              <blockquote className="font-display text-2xl leading-snug">“{q}”</blockquote>
            </figure>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          These are jobs you can hand off. We start with the one taking up your time and set up an
          agent around how you already do it.
        </p>
      </div>
    </section>
  );
}

export function HomeTimeline() {
  return (
    <section id="how" className="scroll-mt-8 bg-ink font-body text-cream">
      <div className="mx-auto max-w-[1280px] px-6 py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/55">
          Your next launch
        </p>
        <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] tracking-[-0.02em]">
          Pick a launch date on Monday.{" "}
          <em className="text-lime">See what can be ready by Friday.</em>
        </h2>

        <div className="relative mt-20 grid gap-10 md:grid-cols-4 md:gap-6">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[9px] hidden h-px md:block"
            style={{
              background:
                "linear-gradient(90deg, var(--lime), color-mix(in oklab, var(--lime) 25%, transparent))",
            }}
          />
          {STEPS.map((s) => (
            <div key={s.day} className="relative">
              <span
                className="block h-[19px] w-[19px] rounded-full bg-lime ring-4 ring-ink"
                aria-hidden="true"
              />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-lime">
                {s.day}
              </p>
              <h3 className="mt-3 font-display text-3xl leading-tight">{s.title}</h3>
              <p className="mt-4 leading-relaxed text-cream/65">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeOffers() {
  return (
    <section id="offers" className="scroll-mt-8 bg-cream font-body text-ink">
      <div className="mx-auto max-w-[1280px] px-6 py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Two ways to work with us
        </p>
        <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] tracking-[-0.02em]">
          Choose who <em>does the work.</em>
        </h2>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {OFFERS.map((o) => (
            <article
              key={o.to}
              className={`flex flex-col rounded-[28px] p-8 md:p-10 ${
                o.featured ? "bg-brand text-brand-foreground" : "bg-ink text-cream"
              }`}
            >
              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${
                  o.featured ? "bg-ink text-cream" : "bg-lime text-ink"
                }`}
              >
                {o.badge}
              </span>
              <h3 className="mt-8 font-display text-5xl leading-none">{o.name}</h3>
              <p className="mt-4 text-lg font-semibold">{o.lead}</p>
              <p className="mt-4 leading-relaxed opacity-85">{o.body}</p>
              <p className="mt-8 border-t border-current/20 pt-6 font-display text-2xl italic">
                {o.fit}
              </p>
              <Link
                to={o.to}
                className={`mt-8 w-fit rounded-full px-6 py-3 text-[15px] font-semibold ${
                  o.featured ? "bg-ink text-cream" : "bg-cream text-ink"
                } transition-opacity hover:opacity-90`}
              >
                {o.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeCapabilities() {
  return (
    <section className="bg-ink font-body text-cream">
      <div className="mx-auto max-w-[1280px] px-6 py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/55">
          What we build
        </p>
        <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] tracking-[-0.02em]">
          Choose where AI works <em className="text-lime">on your business and in it.</em>
        </h2>

        <div className="mt-20 grid gap-16 lg:grid-cols-2">
          {[
            { heading: "Work on the business", items: ON_BUSINESS },
            { heading: "Work in the business", items: IN_BUSINESS },
          ].map((col) => (
            <div key={col.heading}>
              <h3 className="font-display text-3xl">{col.heading}</h3>
              <ol className="mt-8">
                {col.items.map(([title, body], i) => (
                  <li
                    key={title}
                    className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-cream/10 py-6"
                  >
                    <span className="font-display text-2xl italic text-lime">0{i + 1}</span>
                    <div>
                      <h4 className="text-lg font-semibold">{title}</h4>
                      <p className="mt-1.5 leading-relaxed text-cream/65">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
