import { Reveal } from "@/components/site/Reveal";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";
import {
  COMPARE,
  FAQS,
  METRICS,
  PROCESS,
  REPORT_NOTES,
  REPORT_ROWS,
  SERVICES,
  TESTIMONIALS,
} from "@/lib/ai-content-team-content";

const HERO_PHONE =
  "https://vibe.filesafe.space/1796739051909256960/assets/51fcc3f4-1036-47cc-bf59-0504108e3d25.png";
const CONTENT_GRID =
  "https://vibe.filesafe.space/1796739051909256960/assets/ee6655da-ff32-4e49-bffc-03942d4c6fb8.png";

const H2 =
  "text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground";
const SECTION = "mx-auto max-w-[1200px] px-6 py-24";

const ACCENT_BG: Record<string, string> = {
  mint: "bg-mint/50",
  peach: "bg-peach/50",
  lilac: "bg-lilac/50",
  sky: "bg-sky/40",
};

export function Hero() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 md:pt-10">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal>
            <span className="pill-label mb-6 flex w-fit">AI Content Team</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-[clamp(2.9rem,6vw,5.2rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-foreground">
              Put an AI content team to work on your{" "}
              <span className="relative inline-block">
                offers.
                <Scribble variant="circle" />
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
              We run a small team of AI agents that plan, produce, and post short-form video and
              creator-style ads for your offers — then report on every view, follower, and sale each
              Monday. Run it with your team or have ours manage the work.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={CALENDLY_URL} className="taffy-cta px-6 py-3.5 text-[15px]">
                Book a fit call
              </a>
              <a href="#how" className="taffy-secondary px-6 py-3.5 text-[15px] font-semibold">
                See how it works
              </a>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <li>
                <span className="font-semibold text-foreground">Weekly</span> production &amp;
                posting
              </li>
              <li>
                Sales tied back to <span className="font-semibold text-foreground">content</span>
              </li>
              <li>
                A fraction of <span className="font-semibold text-foreground">studio</span> cost
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative mx-auto max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[40px] bg-mint/40 blur-3xl"
            />
            <div className="taffy-lift overflow-hidden rounded-[32px] border border-border bg-card p-3 shadow-[0_30px_60px_-28px_oklch(0.16_0.005_260_/_0.35)]">
              <img
                src={HERO_PHONE}
                alt="A phone showing a short-form video feed produced by the AI content team"
                loading="lazy"
                className="h-full w-full rounded-[24px] object-cover"
              />
            </div>
            <div className="glass-chip absolute -left-6 top-10 flex items-center gap-2 rounded-2xl bg-white/70 px-4 py-2.5 text-sm font-semibold text-foreground">
              <span className="h-2 w-2 rounded-full bg-success" /> 12 Reels queued
            </div>
            <div className="glass-chip absolute -right-4 bottom-12 flex items-center gap-2 rounded-2xl bg-white/70 px-4 py-2.5 text-sm font-semibold text-foreground">
              <span className="h-2 w-2 rounded-full bg-brand" /> +3,210 followers
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Metrics() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16">
      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((m) => (
          <div
            key={m.label}
            className="taffy-lift rounded-[24px] border border-border bg-card p-7 text-center"
          >
            <p className="text-[clamp(2.5rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.03em] text-foreground">
              {m.stat}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

export function ResultsShowcase() {
  return (
    <section className={SECTION}>
      <Reveal>
        <p className="pill-label mb-4 flex w-fit">Client results</p>
        <h2 className={`${H2} max-w-3xl`}>
          Real accounts. Real numbers.{" "}
          <span className="font-serif font-normal italic text-sky">Every Monday.</span>
        </h2>
      </Reveal>
      <Reveal delay={120} className="mt-10 overflow-hidden rounded-[28px] border border-border">
        <img
          src={CONTENT_GRID}
          alt="A grid of short-form video thumbnails produced for client accounts"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </Reveal>
      <Reveal delay={200} className="mt-10 grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.slice(0, 3).map((t) => (
          <div
            key={t.name}
            className="taffy-lift flex flex-col rounded-[24px] border border-border bg-card p-6"
          >
            <div className="flex items-center gap-3">
              <img
                src={t.face}
                alt={t.name}
                loading="lazy"
                className="h-11 w-11 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-bold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.platform}</p>
              </div>
            </div>
            <p className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-foreground">
              {t.stat}
            </p>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t.statLabel}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              &ldquo;{t.quote}&rdquo;
            </p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

export function ServicesBento() {
  return (
    <section className={SECTION}>
      <Reveal>
        <p className="pill-label mb-4 flex w-fit">What the team does</p>
        <h2 className={`${H2} max-w-3xl`}>
          A content team that works{" "}
          <span className="font-serif font-normal italic text-sky">on and in</span> your feed.
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Six jobs the AI content team owns, from the strategy behind a post to the report that
          follows it.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 70}>
            <div className="taffy-lift flex h-full flex-col rounded-[24px] border border-border bg-card p-7">
              <span
                className={`w-fit rounded-full ${ACCENT_BG[s.accent] ?? "bg-mint/50"} px-3 py-1 text-xs font-bold uppercase tracking-wider text-foreground`}
              >
                {s.tag}
              </span>
              <h3 className="mt-5 text-xl font-bold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="how" className={`${SECTION} scroll-mt-24`}>
      <Reveal>
        <p className="pill-label mb-4 flex w-fit">How it works</p>
        <h2 className={`${H2} max-w-3xl`}>
          From brief to{" "}
          <span className="font-serif font-normal italic text-sky">Monday report.</span>
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {PROCESS.map((p, i) => (
          <Reveal key={p.step} delay={i * 80}>
            <div className="taffy-lift flex h-full flex-col rounded-[24px] border border-border bg-card p-7">
              <span className="text-sm font-bold uppercase tracking-wider text-brand">
                {p.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Report() {
  return (
    <section className={SECTION}>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="pill-label mb-4 flex w-fit">Weekly reporting</p>
          <h2 className={H2}>
            One report.{" "}
            <span className="font-serif font-normal italic text-sky">Tied to sales.</span>
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Every Monday you see what posted, what it produced, and what we&rsquo;re doubling down
            on. No vanity metrics — views and followers next to the orders they drove.
          </p>
          <ul className="mt-8 space-y-4">
            {REPORT_NOTES.map((n) => (
              <li key={n} className="flex gap-3 leading-relaxed text-foreground">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {n}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <div className="taffy-lift rounded-[28px] border border-border bg-card p-7 shadow-[0_30px_60px_-28px_oklch(0.16_0.005_260_/_0.3)]">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Monday report
              </p>
              <span className="rounded-full bg-mint/50 px-3 py-1 text-xs font-bold text-foreground">
                This week
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {REPORT_ROWS.map((r) => (
                <div key={r.label} className="rounded-2xl bg-cream p-5">
                  <p className="text-2xl font-extrabold tracking-[-0.02em] text-foreground">
                    {r.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-foreground">{r.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{r.delta}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-border bg-background p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Next week
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                Doubling down on the top-retained hook and moving the drop to Tuesday 6pm.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Compare() {
  return (
    <section className={SECTION}>
      <Reveal>
        <p className="pill-label mb-4 flex w-fit">Why an AI content team</p>
        <h2 className={`${H2} max-w-3xl`}>
          Faster than an agency.{" "}
          <span className="font-serif font-normal italic text-sky">A fraction of the cost.</span>
        </h2>
      </Reveal>
      <Reveal delay={120} className="mt-12 overflow-hidden rounded-[24px] border border-border">
        {COMPARE.map((row) => (
          <div
            key={row.label}
            className="grid border-t border-border first:border-t-0 md:grid-cols-[1fr_1.3fr_1.3fr]"
          >
            <p className="bg-cream p-6 font-bold text-foreground">{row.label}</p>
            <p className="p-6 text-muted-foreground">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-foreground md:hidden">
                AI content team
              </span>
              {row.team}
            </p>
            <p className="p-6 text-muted-foreground">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-foreground md:hidden">
                Content agency
              </span>
              {row.agency}
            </p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className={SECTION}>
      <Reveal>
        <p className="pill-label mb-4 flex w-fit">Owners tell it</p>
        <h2 className={H2}>What changed for them.</h2>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={i * 70}>
            <figure className="taffy-lift flex gap-5 rounded-[24px] border border-border bg-card p-7">
              <img
                src={t.face}
                alt={t.name}
                loading="lazy"
                className="h-14 w-14 shrink-0 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-bold text-foreground">
                  {t.name} · <span className="font-normal text-muted-foreground">{t.role}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-brand">
                  {t.stat} · {t.statLabel}
                </p>
              </div>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className={SECTION}>
      <Reveal>
        <p className="pill-label mb-4 flex w-fit">Common questions</p>
        <h2 className={H2}>Before you book a call.</h2>
      </Reveal>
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
  );
}

export function FinalCta() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24">
      <Reveal>
        <div className="rounded-[32px] bg-ink px-8 py-16 text-primary-foreground md:px-16">
          <h2 className="max-w-2xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
            What&rsquo;s the first offer you want promoted?
          </h2>
          <p className="mt-5 max-w-xl text-lg opacity-80">
            Send us the offer and we&rsquo;ll tell you whether it belongs in an AI Work Sprint or
            under an AI Operations Manager. Either way, the content team gets to work.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a href={CALENDLY_URL} className="taffy-cta px-7 py-3.5 text-[15px] font-semibold">
              Book a fit call
            </a>
            <a
              href={`${SITE_ORIGIN}/pricing`}
              className="font-semibold underline underline-offset-4"
            >
              See pricing
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
