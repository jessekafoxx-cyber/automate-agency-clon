import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";
import { CARD, EYEBROW, H2, SECTION } from "@/components/workshop/styles";

const TITLE = "About Automation Agency | Since 2014";
const DESCRIPTION =
  "Automation Agency started in 2014 doing marketing and tech work for small businesses. Meet the team and see how we moved into AI.";
const HERO_IMAGE =
  "https://vibe.filesafe.space/1796739051909256960/assets/233bca96-d337-4112-8f6c-e34a3d988262.webp";
const TEAM_IMAGE =
  "https://vibe.filesafe.space/1796739051909256960/assets/f78d4d54-cd4f-4b75-bde5-ade7a2515c7c.webp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
  }),
  component: AboutPage,
});

const TIMELINE = [
  {
    year: "2014",
    text: "Automation Agency starts, doing marketing and tech tasks for small businesses.",
  },
  {
    year: "2015 to 2016",
    text: "We become certified consultants for Ontraport and ActiveCampaign, and start using AI to sort incoming work.",
  },
  { year: "2018", text: "Alvin, our first AI assistant, starts routing tasks." },
  { year: "2023", text: "We launch AI copywriting for clients." },
  {
    year: "2026",
    text: "We launch AI Work Sprints and the AI Operations Manager to put AI to work on launches and the work that follows.",
  },
];

const ROLES = [
  { title: "Project managers", body: "Plan the work and make sure it's done on time." },
  { title: "Graphic designers", body: "Lead magnets, slide decks and brand graphics." },
  { title: "Video editors", body: "From raw footage to ready to publish." },
  { title: "Web developers", body: "Landing pages, full sites and ongoing upkeep." },
  { title: "Automation experts", body: "Email sequences, CRM setup and AI employees." },
];

const BELIEFS = [
  {
    title: "Systemise the routine, humanise the exceptions",
    body: "AI handles what's predictable. People bring judgement and care.",
  },
  {
    title: "Own your mistakes and learn from them",
    body: "We fix what we get wrong, and get better.",
  },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-[1200px] px-6 pb-20 pt-6 md:pt-10">
          <div className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
            <div>
              <h1 className="text-[clamp(2.7rem,5.6vw,4.8rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground">
                Years of doing this work{" "}
                <span className="relative inline-block">
                  by hand
                  <Scribble />
                </span>
                . Now AI does much of it.
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
                We began in 2014 as a small team doing marketing and tech jobs for owners. After
                more than 750,000 tasks, we know which work AI can take on, and where a person still
                needs to be involved.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`${SITE_ORIGIN}/#ways`}
                  className="rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
                >
                  See the two ways to work with us
                </a>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[28px] bg-cream">
              <img
                src={HERO_IMAGE}
                alt="Carl Taylor, founder of Automation Agency"
                className="aspect-[4/5] w-full object-cover"
              />
              <span className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1 text-sm font-semibold text-foreground">
                Carl Taylor, founder
              </span>
            </div>
          </div>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>Why we exist.</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <div>
              <p className="text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-foreground">
                Our mission is to help business owners keep up with the AI shift, without having to
                work out all of it alone.
              </p>
            </div>
            <div className="space-y-5 leading-relaxed text-muted-foreground">
              <p>
                Carl Taylor has been in business for about 25 years. He started with websites, moved
                into home automation, then ran an IT company for eight years. His team installed the
                systems and then looked after them, so the owner didn't have to.
              </p>
              <p>
                In 2014 he started Automation Agency. Owners sent in the tasks they didn't have time
                for, and our team, the Automation Heroes, got them done. More than 40 people have
                worked on it over the years.
              </p>
              <p>
                In 2016 we began using AI inside our own business to sort incoming requests and send
                each one to the right person. Today AI can do much of the work itself.
              </p>
              <p>
                The job has come full circle. We install AI in your business and help you keep it
                running, or we run it for you.
              </p>
            </div>
          </div>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>How we got here.</h2>
          <ol className="mt-12 space-y-8 border-l border-border pl-8">
            {TIMELINE.map((t) => (
              <li key={t.year} className="relative">
                <span
                  className="absolute -left-[37px] top-2 h-3 w-3 rounded-full bg-sky"
                  aria-hidden="true"
                />
                <p className="text-2xl font-bold text-foreground">{t.year}</p>
                <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">{t.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>The people behind it.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            More than 30 specialists work at Automation Agency, including project managers,
            designers, video editors, web developers and automation experts. We call them the
            Automation Heroes.
          </p>
          <img
            src={TEAM_IMAGE}
            alt="The Automation Agency team on a video call"
            loading="lazy"
            className="mt-12 w-full rounded-[28px] object-cover"
          />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {ROLES.map((r) => (
              <div key={r.title} className="rounded-[24px] bg-cream p-7">
                <h3 className="text-xl font-bold text-foreground">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>What we believe.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {BELIEFS.map((b) => (
              <div key={b.title} className={CARD}>
                <h3 className="text-xl font-bold text-foreground">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-6 pb-24">
          <div className="rounded-[32px] bg-ink px-8 py-16 text-primary-foreground md:px-16">
            <h2 className="max-w-2xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
              Two ways to work with us.
            </h2>
            <p className="mt-5 max-w-xl text-lg opacity-80">
              Bring us a project to finish with AI Work Sprints, or have an AI Operations Manager
              run it for you every week.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href={`${SITE_ORIGIN}/#ways`}
                className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
              >
                See the two ways
              </a>
              <a href={CALENDLY_URL} className="font-semibold underline underline-offset-4">
                Book a call
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
