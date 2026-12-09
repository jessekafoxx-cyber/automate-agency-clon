import { Link } from "@tanstack/react-router";
import { CALENDLY_URL, IMG } from "@/lib/site-content";

const STATS = [
  {
    value: "3,000+",
    label:
      "new registrants for a workforce development program, with tracking the organization used to report participation.",
  },
  {
    value: "$2.9M",
    label:
      "in conversion value for an ecommerce advertiser we supported with creative, copy, and account management.",
  },
  {
    value: "$22K+",
    label: "in revenue from a subscription launch that ran on $4,000 in ad spend.",
  },
  {
    value: "3,000+",
    label: "community members supported through backend operations and member support.",
  },
];

const DECISIONS = [
  {
    title: "Join the $97 workshop",
    body: "Spend a day with us building a real AI setup for one of your offers. You leave with a working draft and a clear picture of what an AI Work Sprint or AI Operations Manager would take on next.",
    cta: "Join the workshop →",
    to: "/workshop" as const,
    featured: true,
  },
  {
    title: "Join our newsletter",
    body: "We send short notes on how we’re using AI to build sales pages, produce campaign content, and manage what happens after the launch. Read a few, then decide when you’re ready to hand off the work.",
    cta: "Join the newsletter →",
    href: CALENDLY_URL,
    featured: false,
  },
  {
    title: "See if it’s a fit",
    body: "Not sure which way to go? Book a call and tell us what you’re trying to finish or run. We’ll talk through what suits your business, whether that’s a Sprint, ongoing management, or something else.",
    cta: "Book a call →",
    href: CALENDLY_URL,
    featured: false,
  },
];

export function HomeProof() {
  return (
    <section className="bg-cream font-body text-ink">
      <div className="mx-auto max-w-[1280px] px-6 py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Client work
        </p>
        <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] tracking-[-0.02em]">
          More than 3,000 people registered.{" "}
          <em>The organization could also show who participated.</em>
        </h2>

        <div className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-ink/10 bg-ink/10 md:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col bg-background p-8">
              <p className="font-display text-6xl leading-none tracking-[-0.02em]">{s.value}</p>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeFounder() {
  return (
    <section className="bg-ink font-body text-cream">
      <div className="mx-auto grid max-w-[1280px] items-center gap-16 px-6 py-28 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative">
          <img
            src={IMG.founder}
            alt="Jesseka Foxx, Founder"
            loading="lazy"
            className="aspect-[4/5] w-full rounded-[28px] object-cover object-top"
          />
          <span className="absolute bottom-5 left-5 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-ink">
            Jesseka Foxx, Founder
          </span>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/55">
            Since 2019
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.98] tracking-[-0.02em]">
            We’ve been responsible for <em className="text-lime">what happens after</em> the
            campaign goes live.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-cream/70">
            Automation Agency grew out of hands-on work in marketing and business operations. That
            experience shows up in the details of a build. Before a launch email goes out, we test
            the purchase from a phone. When someone buys, their sales reminders stop. When a
            prospect asks for something outside the offer, the right person sees the question.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-cream/70">
            That’s what an AI operator owns: how the pieces work together once real customers start
            using them.
          </p>
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-cream/10 pt-8">
            <div>
              <dt className="sr-only">Experience</dt>
              <dd className="font-display text-4xl">2019</dd>
              <dd className="mt-1 text-xs leading-snug text-cream/55">
                in marketing and operations
              </dd>
            </div>
            <div>
              <dt className="sr-only">Community</dt>
              <dd className="font-display text-4xl">3,000+</dd>
              <dd className="mt-1 text-xs leading-snug text-cream/55">
                community members supported
              </dd>
            </div>
            <div>
              <dt className="sr-only">Ad spend</dt>
              <dd className="font-display text-4xl">$426K+</dd>
              <dd className="mt-1 text-xs leading-snug text-cream/55">
                ad spend on one ecommerce account
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function HomeDecisions() {
  return (
    <section className="bg-cream font-body text-ink">
      <div className="mx-auto max-w-[1280px] px-6 py-28">
        <h2 className="max-w-3xl font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] tracking-[-0.02em]">
          Not ready to go all in? <em>Consider these instead.</em>
        </h2>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {DECISIONS.map((d) => {
            const cls = `group flex flex-col rounded-3xl border p-8 transition-transform hover:-translate-y-1 ${
              d.featured
                ? "border-brand bg-brand text-brand-foreground"
                : "border-ink/10 bg-background text-ink"
            }`;
            const inner = (
              <>
                <h3 className="font-display text-3xl leading-tight">{d.title}</h3>
                <p
                  className={`mt-4 leading-relaxed ${d.featured ? "opacity-90" : "text-muted-foreground"}`}
                >
                  {d.body}
                </p>
                <span className="mt-auto pt-8 text-sm font-semibold underline underline-offset-4">
                  {d.cta}
                </span>
              </>
            );
            if ("to" in d) {
              return (
                <Link key={d.title} to={d.to} className={cls}>
                  {inner}
                </Link>
              );
            }
            return (
              <a key={d.title} href={d.href} className={cls}>
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
