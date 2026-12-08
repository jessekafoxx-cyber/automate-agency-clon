import { createFileRoute } from "@tanstack/react-router";
import { Play } from "lucide-react";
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

const VIDEO_BASE = "https://vibe.filesafe.space/1796739051909256960/assets/";

const FEATURED = [
  {
    name: "Taki Moore",
    business: "Million Dollar Coach",
    image: `${VIDEO_BASE}4947b745-7ffe-42ae-b2e7-6ecabdb437be.webp`,
  },
  {
    name: "Ari Meisel",
    business: "Less Doing",
    image: `${VIDEO_BASE}82f8dbb5-f909-40e9-bfaa-72957164e2d6.webp`,
  },
  {
    name: "Howard Kingston",
    business: "Escape Velocity",
    image: `${VIDEO_BASE}355248cc-5369-41d6-b5e1-243233e93204.jpg`,
  },
  {
    name: "Gianluca Malacrino",
    business: "The Contractor Consultants",
    image: `${VIDEO_BASE}36386f21-ce93-4233-bda4-3bbdffb0ff08.jpg`,
  },
  {
    name: "Brody Lee",
    business: "Beyond Impact",
    image: `${VIDEO_BASE}06968665-7a3a-4d87-8400-417541bd8bed.jpg`,
  },
  {
    name: "Naomi Mulgat",
    business: "Baby Deluxe",
    image: `${VIDEO_BASE}ef441d66-f65b-4781-968d-e48ca882781f.jpg`,
  },
  {
    name: "Pam Perry",
    business: "Digital Business Acceleration",
    image: `${VIDEO_BASE}d26f6aae-06bf-494c-9101-3a4095da6eaa.webp`,
  },
  {
    name: "Rahz Slaughter",
    business: "Meta Burn FL",
    image: `${VIDEO_BASE}3845431d-630e-47cb-a25a-5d2bc36a9702.webp`,
  },
  {
    name: "Emma Dewey",
    business: "Babyem",
    image: `${VIDEO_BASE}802ddebe-054c-4354-806f-5e03591538aa.webp`,
  },
  {
    name: "Steve Henderson",
    business: "Rockstar Brewers Academy",
    image: `${VIDEO_BASE}a8aae263-d1bb-4cc9-b44f-f3dbcc470712.jpg`,
  },
];

const GROUPS = [
  {
    title: "Running their own AI",
    body: "Owners who learned to set up and run their own AI, with an expert beside them.",
  },
  {
    title: "Handing the work to our team",
    body: "Owners who gave their marketing, admin and tech work to an AI Operations Manager and our team.",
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
          <h2 className={H2}>Watch owners tell it.</h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FEATURED.map((f) => (
              <li
                key={f.name}
                className="group relative aspect-[3/4] overflow-hidden rounded-[20px] bg-ink text-primary-foreground"
              >
                <img
                  src={f.image}
                  alt={`${f.name}, ${f.business}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-md">
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-bold leading-tight">{f.name}</p>
                  <p className="mt-1 text-sm opacity-80">{f.business}</p>
                </div>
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
