import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter, StickyBar } from "@/components/site/SiteFooter";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, IMG, SITE_ORIGIN } from "@/lib/site-content";
import { CARD, EYEBROW, H2, SECTION } from "@/components/workshop/styles";

const TITLE = "Pricing | Automation Agency";
const DESCRIPTION =
  "USD pricing for the Automation Lab and the Business Manager. Learn to run your own AI, or have our team run it for you.";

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

const LAB_INCLUDES = [
  "One live group call a week for six weeks",
  "A new AI employee set up with you on each call",
  "A weekly call after that to add more, built around your business",
  "Clear updates on which AI changes matter to you",
];

const LAB_SETUP = [
  "An assistant for your inbox and calendar",
  "A writer for your posts and emails",
  "A video editor",
  "A media buyer for your ads",
  "An analyst for your numbers",
];

const BM_INCLUDES = [
  "One named person on our team, working in your business",
  "Our AI tools used for every task, checked before it reaches you",
  "A first-month plan agreed with you in writing",
  "Ongoing upkeep, so the work keeps running",
];

const COMPARE = [
  { label: "Who runs it", lab: "You, with an expert beside you", bm: "A person on our team" },
  {
    label: "Your time",
    lab: "A weekly call and some hands-on work",
    bm: "Briefing your Business Manager",
  },
  { label: "What you learn", lab: "How to run your own AI", bm: "Nothing new required" },
  {
    label: "Price",
    lab: "$335 USD a week for six weeks, then $250 USD",
    bm: "$577 USD a week, billed at $2,500 USD a month",
  },
];

const FAQS = [
  {
    q: "Do I need to know anything about AI?",
    a: "Not for a Business Manager. For the Automation Lab, you only need to have tried a tool like ChatGPT.",
  },
  {
    q: "Can I move from one plan to the other?",
    a: "Yes. Start in the Lab and hand it over if you'd rather not run it. Or start with a Business Manager and move to the Lab when you're ready.",
  },
  {
    q: "Does my plan change if I'm already a client?",
    a: "No. Your current plan stays as it is. Later on, we'll give you the option to move to one of these.",
  },
];

function PricingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 md:pt-10">
          <div className="grid items-center gap-12 md:grid-cols-[1.05fr_1fr]">
            <div>
              <h1 className="text-[clamp(2.9rem,6.4vw,5.6rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-foreground">
                Clear prices for{" "}
                <span className="relative inline-block">
                  two ways
                  <Scribble />
                </span>{" "}
                to run your AI.
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
                Learn to run it yourself with our help, or pay a person on our team to run it for
                you. Every price on this page is in US dollars.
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
                  <span className="font-semibold text-foreground">1,000+ owners</span> since 2014 ·
                  4.5 on Trustpilot
                </p>
              </div>
            </div>
            <div className="rounded-[28px] bg-cream p-8">
              <p className={EYEBROW}>Pick the one that fits</p>
              <p className="mt-4 text-2xl font-bold text-foreground">
                Want to own your AI? Choose the Lab. Want it done for you? Choose the Business
                Manager.
              </p>
              <a
                href="#ways"
                className="mt-8 inline-flex rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
              >
                Compare the two
              </a>
            </div>
          </div>
        </section>

        <section id="ways" className="mx-auto max-w-[1200px] scroll-mt-8 px-6 pb-24">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col rounded-[28px] bg-brand p-9 text-brand-foreground">
              <span className="w-fit rounded-full bg-background/20 px-3.5 py-1.5 text-xs font-semibold">
                Our pick for most owners
              </span>
              <p className="mt-8 text-sm font-semibold uppercase tracking-wider opacity-90">
                We teach you to run it
              </p>
              <h2 className="mt-2 text-[clamp(2.5rem,4vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
                Automation Lab
              </h2>
              <p className="mt-8 text-2xl font-bold">$335 USD a week for six weeks</p>
              <p className="mt-1 text-sm opacity-90">Then $250 USD a week. Cancel anytime.</p>
              <h3 className="mt-8 text-sm font-bold uppercase tracking-wider opacity-90">
                What's included
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed opacity-95">
                {LAB_INCLUDES.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <h3 className="mt-8 text-sm font-bold uppercase tracking-wider opacity-90">
                Some of what we set up with you
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed opacity-95">
                {LAB_SETUP.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <p className="rounded-2xl bg-background/15 p-5 text-sm leading-relaxed">
                  <span className="font-bold">Our promise.</span> Come to the calls and do the work
                  for two weeks. If it isn't useful, we give your money back.
                </p>
                <a
                  href={`${SITE_ORIGIN}/automation-lab`}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  More about the Automation Lab
                </a>
              </div>
            </div>

            <div className="flex flex-col rounded-[28px] bg-ink p-9 text-primary-foreground">
              <span className="w-fit rounded-full bg-background/15 px-3.5 py-1.5 text-xs font-semibold">
                Done for you
              </span>
              <p className="mt-8 text-sm font-semibold uppercase tracking-wider opacity-80">
                We run it for you
              </p>
              <h2 className="mt-2 text-[clamp(2.5rem,4vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
                Business Manager
              </h2>
              <p className="mt-8 text-2xl font-bold">$577 USD a week</p>
              <p className="mt-1 text-sm opacity-80">Billed monthly at $2,500 USD.</p>
              <h3 className="mt-8 text-sm font-bold uppercase tracking-wider opacity-80">
                What's included
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed opacity-90">
                {BM_INCLUDES.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <p className="rounded-2xl bg-background/10 p-5 text-sm leading-relaxed">
                  <span className="font-bold">Our promise.</span> We agree a first-month plan with
                  you. If we don't deliver it, you don't pay for that month.
                </p>
                <a
                  href={`${SITE_ORIGIN}/business-manager`}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
                >
                  More about the Business Manager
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
                    Automation Lab
                  </span>
                  {row.lab}
                </p>
                <p className="p-6 text-muted-foreground">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider md:hidden">
                    Business Manager
                  </span>
                  {row.bm}
                </p>
              </div>
            ))}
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
            Book a call. We'll ask what you want off your plate and tell you which way suits you.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a
              href={CALENDLY_URL}
              className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              Book a call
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
