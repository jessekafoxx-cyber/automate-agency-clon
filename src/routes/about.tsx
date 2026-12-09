import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, IMG, SITE_ORIGIN } from "@/lib/site-content";
import { CARD, EYEBROW, H2, SECTION } from "@/components/workshop/styles";

const TITLE = "About Subtasks.ai | AI Operations Since 2019";
const DESCRIPTION =
  "Subtasks.ai helps business owners productize what they sell, shorten their sales cycle, and deliver results with AI. Meet the founder and see the businesses we've helped operate.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMG.founder },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMG.founder },
    ],
  }),
  component: AboutPage,
});

const ACCENT = "font-serif font-normal italic text-sky";

const AREAS = [
  {
    title: "Traffic",
    body: "Getting your offers in front of more potential customers.",
  },
  {
    title: "Conversion",
    body: "Shortening the time it takes to turn interest into revenue.",
  },
  {
    title: "Delivery",
    body: "Reducing the time, labor, and cost of delivering what you sell.",
  },
];

const STATS = [
  {
    value: "$2.89M+",
    label: "In conversion value across an ecommerce advertising account we supported.",
  },
  { value: "3,000+", label: "New registrants generated for a workforce development organization." },
  {
    value: "3,000+",
    label:
      "Members supported through the backend operations of a digital business education community.",
  },
  {
    value: "$22K+",
    label: "In revenue generated from a new subscription launch with $4,000 in advertising spend.",
  },
];

const WAYS = [
  {
    tag: "AI Ops Lab",
    title: "AI Ops Lab",
    body: "Productize your services and install the AI employees to help you sell and deliver them.",
  },
  {
    tag: "AI Work Sprints",
    title: "AI Work Sprints",
    body: "Hire our operators to complete a defined project from planning through handoff.",
  },
  {
    tag: "AI Operations Manager",
    title: "AI Operations Manager",
    body: "Bring in an experienced operator to manage your AI systems and oversee ongoing execution.",
  },
];

function AboutPage() {
  return (
    <div className="taffy min-h-screen text-foreground">
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1200px] px-6 pb-20 pt-6 md:pt-10">
          <div className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
            <div>
              <h1 className="text-[clamp(2.7rem,5.6vw,4.8rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground">
                We've spent years running businesses behind the scenes. Now we're building{" "}
                <span className={ACCENT}>AI teams</span> to do the work.
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
                Subtasks.ai helps business owners productize what they sell, shorten their sales
                cycle, and deliver results for their customers with AI.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`${SITE_ORIGIN}/#ways`}
                  className="taffy-cta px-7 py-3.5 text-[15px] font-semibold"
                >
                  Explore ways to work with us
                </a>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[28px] bg-mint">
              <img
                src={IMG.founder}
                alt="Jesseka Foxx, founder of Subtasks.ai"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <span className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1 text-sm font-semibold text-foreground shadow-xs">
                Jesseka Foxx, founder
              </span>
            </div>
          </div>
        </section>

        {/* Our background */}
        <section className={SECTION}>
          <p className={EYEBROW}>Our background</p>
          <h2 className={`${H2} mt-4 max-w-3xl`}>
            The work behind the businesses we've helped operate.
          </h2>
          <div className="mt-12 grid gap-12 md:grid-cols-[1fr_1fr]">
            <div className="space-y-5 leading-relaxed text-muted-foreground">
              <p>
                Our background is in marketing, technology, and business operations. We've managed
                the campaigns, coordinated the teams, launched the products, and handled the work
                that comes with serving thousands of customers.
              </p>
              <p>
                Today, we take those same frameworks and use them to build businesses that require
                less of the owner's time to operate.
              </p>
            </div>
            <div className="rounded-[28px] border-2 border-ink bg-background p-8">
              <h3 className="text-2xl font-bold text-foreground">Meet Jesseka Foxx</h3>
              <p className="mt-1 text-sm font-semibold text-muted-foreground">
                Founder of Subtasks.ai
              </p>
              <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                <p>
                  I've spent most of my career being the person business owners bring in when
                  they're ready to grow beyond what they can manage themselves.
                </p>
                <p>
                  My background is in computer science, marketing, and business operations. Since
                  2019, I've worked with agencies, ecommerce brands, coaching companies, and
                  nonprofits in roles ranging from account management and media buying to serving as
                  a fractional COO.
                </p>
                <p>
                  I've been responsible for figuring out how businesses acquire customers, generate
                  sales, deliver their offers profitably, and manage the people and technology
                  responsible for making it all happen.
                </p>
                <p>
                  And somewhere along the way, I started questioning how much of that work actually
                  required another hire, another meeting, or another monthly retainer.
                </p>
                <p className="font-semibold text-foreground">That's where Subtasks.ai comes in.</p>
              </div>
            </div>
          </div>
        </section>

        {/* What we believe */}
        <section className={SECTION}>
          <p className={EYEBROW}>What we believe</p>
          <h2 className={`${H2} mt-4 max-w-3xl`}>
            A small team should be able to run a much bigger business.
          </h2>
          <div className="mt-10 grid gap-12 md:grid-cols-[1.1fr_1fr]">
            <div className="space-y-5 leading-relaxed text-muted-foreground">
              <p>
                You should be able to launch a new offer without spending months coordinating a
                team. You should be able to take on another client without immediately looking for
                another contractor. And you should be able to make money from your expertise before
                committing to weeks of implementation.
              </p>
              <p>
                AI makes a lot of that possible when you have the right business model and operating
                systems behind it.
              </p>
            </div>
            <div className="rounded-[24px] bg-cream p-8">
              <p className="text-lg leading-relaxed text-foreground">
                That's why we focus on three areas.
              </p>
              <ul className="mt-6 space-y-4">
                {AREAS.map((a) => (
                  <li key={a.title}>
                    <p className="text-lg font-bold text-foreground">{a.title}</p>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{a.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Stats / frameworks */}
        <section className={SECTION}>
          <p className={EYEBROW}>The results</p>
          <h2 className={`${H2} mt-4 max-w-3xl`}>
            Frameworks from real businesses we've helped operate.
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {STATS.map((s) => (
              <div key={s.label} className={`${CARD} taffy-lift`}>
                <p className="text-4xl font-extrabold tracking-[-0.03em] text-foreground">
                  {s.value}
                </p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
          <a
            href={`${SITE_ORIGIN}/#ways`}
            className="mt-10 inline-flex font-semibold underline underline-offset-4"
          >
            Explore our client work →
          </a>
        </section>

        {/* Future of work */}
        <section className={SECTION}>
          <p className={EYEBROW}>The future of work</p>
          <h2 className={`${H2} mt-4 max-w-3xl`}>
            A solo agency or tiny crew can run like a much bigger team.
          </h2>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            <div className="space-y-5 leading-relaxed text-muted-foreground">
              <p>
                The work that used to require a marketing coordinator, a sales assistant, and an ops
                manager can now be handled by one person and the systems behind them. A solo founder
                can run an agency. A two-person team can serve the clients a department used to.
              </p>
              <p>
                AI employees handle the recurring work — drafting the content, following up with
                leads, onboarding customers, and keeping the pieces moving. You stay where your
                judgment is needed and let the systems carry the rest.
              </p>
              <p>
                Less hiring, fewer handoffs, and more capacity without growing payroll at the same
                rate. That's the version we help you build.
              </p>
            </div>
            <div className="rounded-[28px] bg-ink p-8 text-primary-foreground">
              <p className="text-[26px] font-medium leading-[1.25] tracking-[-0.02em]">
                "I want business owners to have the freedom to decide how involved they want to be
                in the day-to-day operations of a business they own."
              </p>
              <p className="mt-8 text-sm font-semibold opacity-90">Jesseka Foxx</p>
              <p className="text-sm opacity-70">Founder & AI Operations Strategist, Subtasks.ai</p>
            </div>
          </div>
        </section>

        {/* Ways to work with us */}
        <section className="mx-auto max-w-[1200px] px-6 pb-24">
          <div className="rounded-[32px] bg-cream px-8 py-16 md:px-16">
            <h2 className="max-w-2xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-foreground">
              Build your own AI team or put ours to work.
            </h2>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {WAYS.map((w) => (
                <div
                  key={w.title}
                  className="rounded-[24px] border border-border bg-background p-7 taffy-lift"
                >
                  <span className="rounded-full bg-mint/60 px-3 py-1 text-xs font-semibold text-foreground">
                    {w.tag}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-foreground">{w.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{w.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href={`${SITE_ORIGIN}/#ways`}
                className="taffy-cta px-7 py-3.5 text-[15px] font-semibold"
              >
                Explore ways to work with us
              </a>
              <a href={CALENDLY_URL} className="font-semibold underline underline-offset-4">
                Book a Call
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
