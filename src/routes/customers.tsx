import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";
import { CARD, EYEBROW, H2, SECTION } from "@/components/workshop/styles";

const TITLE = "Customers | Automation Agency Reviews and Stories";
const DESCRIPTION =
  "Owners who run their own AI and owners who hand the work to our team. Read their reviews and watch their stories.";
const TRUSTPILOT = "https://www.trustpilot.com/review/automationagency.com";

export const Route = createFileRoute("/customers")({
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
  component: CustomersPage,
});

const STATS = [
  { value: "4.5", label: "On Trustpilot, from 30 reviews" },
  { value: "1,000+", label: "Businesses served" },
  { value: "750,000+", label: "Tasks done" },
  { value: "12", label: "Years doing this work" },
];

const FEATURED = [
  { name: "Taki Moore", business: "Million Dollar Coach" },
  { name: "Ari Meisel", business: "Less Doing" },
  { name: "Howard Kingston", business: "Escape Velocity" },
  { name: "Gianluca Malacrino", business: "The Contractor Consultants" },
  { name: "Brody Lee", business: "Beyond Impact" },
  { name: "Naomi Mulgat", business: "Baby Deluxe" },
  { name: "Pam Perry", business: "Digital Business Acceleration" },
  { name: "Rahz Slaughter", business: "Meta Burn FL" },
  { name: "Emma Dewey", business: "Babyem" },
  { name: "Steve Henderson", business: "Rockstar Brewers Academy" },
];

const GROUPS = [
  {
    title: "Running their own AI",
    body: "Owners who learned to set up and run their own AI, with an expert beside them.",
  },
  {
    title: "Handing the work to our team",
    body: "Owners who gave their marketing, admin and tech work to a Business Manager and our team.",
  },
];

function CustomersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 md:pt-10">
          <h1 className="max-w-4xl text-[clamp(2.7rem,5.6vw,4.8rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground">
            More than 1,000 businesses since 2014. Hear from the{" "}
            <span className="relative inline-block">
              owners
              <Scribble />
            </span>
            .
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Some of them run their own AI now. Others hand the work to our team. Their reviews are
            their own words, and we link to where they were posted.
          </p>
          <dl className="mt-14 grid gap-8 border-y border-border py-10 sm:grid-cols-2 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-4xl font-extrabold tracking-[-0.03em] text-foreground">
                  {s.value}
                </dd>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </dl>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>Owners featured in video.</h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FEATURED.map((f) => (
              <li
                key={f.name}
                className="flex aspect-[4/5] flex-col justify-end rounded-[24px] bg-ink p-5 text-primary-foreground"
              >
                <p className="font-bold leading-tight">{f.name}</p>
                <p className="mt-1 text-sm opacity-75">{f.business}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={SECTION}>
          <p className={EYEBROW}>Written reviews</p>
          <h2 className={`${H2} mt-4`}>Two kinds of owners.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {GROUPS.map((g) => (
              <div key={g.title} className={CARD}>
                <h3 className="text-2xl font-bold text-foreground">{g.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{g.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-[24px] bg-cream p-8">
            <p className="text-lg leading-relaxed text-foreground">
              Full written reviews are published on Trustpilot. Read every one there.
            </p>
            <a
              href={TRUSTPILOT}
              className="mt-6 inline-flex rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              Read every review on Trustpilot
            </a>
          </div>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>Want to be a story like these?</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Book a call. We'll ask what you want off your plate and tell you which way suits you.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href={CALENDLY_URL}
              className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              Book a call
            </a>
            <a
              href={`${SITE_ORIGIN}/pricing`}
              className="font-semibold underline underline-offset-4"
            >
              See pricing
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
