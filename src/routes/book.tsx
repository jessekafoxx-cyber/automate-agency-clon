import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { IMG } from "@/lib/site-content";

const TITLE = "Book a Call | Subtasks.ai";
const DESCRIPTION =
  "Pick a time for a 30-minute call with Subtasks.ai to map where AI can take work off your plate, from sales to delivery.";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  component: BookPage,
});

const GET_ITEMS = [
  "A review of the offer you sell or want to sell",
  "The first places AI could take real work off your plate",
  "A clear scope and price before anything starts",
  "A next step, whether or not we work together",
];

const FAQS = [
  {
    q: "What happens on the strategy call?",
    a: "We review how you sell and deliver your offer today, identify where AI could take on real work, and sketch a plan. You keep the plan either way.",
  },
  {
    q: "Who will I talk to?",
    a: "Jesseka Foxx, founder of Subtasks.ai. You'll speak with the person who would scope and run your project, not a sales rep.",
  },
  {
    q: "Do I need to prepare anything?",
    a: "Bring a rough idea of the offer you sell or the process that eats your time. A link to your website or sales page helps, but it isn't required.",
  },
  {
    q: "What if we're not a fit?",
    a: "We'll tell you directly and point you to the next step, which might be the AI Ops Workshop or a clearer plan you can run yourself.",
  },
];

function BookPage() {
  return (
    <div className="taffy min-h-screen text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-6 pb-24 pt-8 md:pt-14">
        <section className="taffy-rise mx-auto max-w-2xl text-center">
          <span className="pill-label">30 min · Strategy call</span>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-foreground md:text-7xl">
            Book your <span className="font-serif font-normal italic">strategy call</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Pick a time, tell us about your business, and we&apos;ll come prepared with a clear next
            step for your offer, your sales process, or the work that keeps landing on your plate.
          </p>
        </section>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <BookingFlow />

          <aside className="flex flex-col gap-6">
            <div className="rounded-[2rem] border border-border bg-card/80 p-8 shadow-[0_30px_80px_-30px_oklch(0.16_0.005_260/0.12)] backdrop-blur-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                You&apos;ll <span className="font-serif font-normal italic">get</span>
              </h2>
              <ul className="mt-6 space-y-4">
                {GET_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <figure className="rounded-[2rem] border border-border bg-peach/50 p-8">
              <blockquote className="text-lg leading-relaxed text-foreground">
                “Every call is with me. You&apos;ll leave with a clear next step, even if that means
                we&apos;re not the right fit.”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img
                  src={IMG.founder}
                  alt="Jesseka Foxx, founder of Subtasks.ai"
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">Jesseka Foxx</p>
                  <p className="text-xs text-muted-foreground">
                    Founder &amp; AI Operations Strategist
                  </p>
                </div>
              </figcaption>
            </figure>
          </aside>
        </div>

        <section className="mt-28 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              Before the <span className="font-serif font-normal italic">call</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">
              Everything people ask before booking. Still curious? Ask me directly on the call.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {FAQS.map((faq, index) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  <span className="flex items-baseline gap-4">
                    <span className="font-serif italic text-muted-foreground">0{index + 1}</span>
                    {faq.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-lg transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl pl-10 text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-28 text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
            Not ready to <span className="font-serif font-normal italic">talk yet?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Start with the workshop or compare the two ways we work with businesses.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/workshop" className="taffy-cta px-7 py-3.5 text-sm">
              See the workshop
            </Link>
            <Link to="/ai-work-sprints" className="taffy-secondary px-7 py-3.5 text-sm">
              Explore AI Work Sprints
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
