import { useState } from "react";
import { Scribble } from "@/components/site/Scribble";
import { CALENDLY_URL, IMG } from "@/lib/site-content";
import {
  W2_AUDIENCES,
  W2_BRIEF,
  W2_FAQS,
  W2_MONDAY_AI,
  W2_MONDAY_NOW,
  W2_NEXT,
  W2_QUOTES,
  W2_SERVICES,
  W2_STATS,
  W2_STEPS,
  W2_STORY_TABS,
  W2_WAYS,
} from "@/lib/workshop2-content";

const SECTION = "mx-auto max-w-[1200px] px-6 py-24";
const H2 =
  "text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground";
const ACCENT = "font-serif font-normal italic text-sky";
const PILL = "pill-label";
const BTN_PRIMARY =
  "taffy-cta inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[15px] font-semibold";
const BTN_GHOST =
  "inline-flex items-center justify-center rounded-full border border-border bg-background px-6 py-3.5 text-[15px] font-semibold text-foreground shadow-xs transition-colors hover:bg-muted";

const SOUND_TONE = [
  "bg-mint text-foreground",
  "bg-ink text-primary-foreground",
  "bg-peach text-foreground",
  "bg-lilac text-foreground",
];
const PASTEL_TONE = ["bg-mint", "bg-peach", "bg-lilac", "bg-card"];

export function W2Hero() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 md:pt-10">
      <div className="grid items-center gap-12 md:grid-cols-[1.05fr_1fr]">
        <div>
          <span className={`${PILL} taffy-rise mb-8 flex w-fit`}>
            AI Work Sprints · AI Operations Manager
          </span>
          <h1
            className="taffy-rise text-[clamp(2.9rem,6.4vw,5.6rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-foreground"
            style={{ animationDelay: "80ms" }}
          >
            Get the work{" "}
            <span className={`relative inline-block ${ACCENT}`}>
              done
              <Scribble variant="circle" />
            </span>{" "}
            without doing it all yourself.
          </h1>
          <p
            className="taffy-rise mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "160ms" }}
          >
            We set up AI to take on your marketing, sales and admin work. Learn to run it with our
            help, or have someone on our team run it for you, week to week.
          </p>
          <div className="taffy-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
            <a href="#ways" className={BTN_PRIMARY}>
              See the two ways to work with us
            </a>
            <a href="#how" className={BTN_GHOST}>
              How it works
            </a>
          </div>
          <p
            className="taffy-rise mt-6 text-sm text-muted-foreground"
            style={{ animationDelay: "320ms" }}
          >
            <span className="font-semibold text-foreground">1,000+ owners</span> since 2014 · 4.5 on
            Trustpilot
          </p>
        </div>

        <div className="relative">
          <div
            className="taffy-rise relative overflow-hidden rounded-[28px] bg-mint"
            style={{ animationDelay: "200ms" }}
          >
            <img
              src={IMG.founder}
              alt="Jesseka Foxx, Founder"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <span className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1 text-sm font-semibold text-foreground shadow-xs">
              Jesseka Foxx, Founder
            </span>
          </div>
          <div
            className="taffy-rise absolute -bottom-6 -left-4 w-[78%] rounded-2xl border border-border bg-card p-5 shadow-xl md:-left-10"
            style={{ animationDelay: "420ms" }}
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-bold text-foreground">Done before you sat down</h2>
              <span className="text-xs text-muted-foreground">Example</span>
            </div>
            <ul className="space-y-2.5">
              {W2_BRIEF.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13px] leading-snug text-foreground"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success text-[10px] font-bold text-primary-foreground">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function W2Audiences() {
  return (
    <div className="mx-auto max-w-[1200px] px-6">
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y border-border py-6 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">Built for</span>
        {W2_AUDIENCES.map((a) => (
          <span key={a}>{a}</span>
        ))}
      </div>
    </div>
  );
}

export function W2Sound() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>Sound like you?</h2>
      <div className="mt-10 flex flex-wrap gap-3">
        {W2_QUOTES.map((q, i) => (
          <span
            key={q}
            className={`taffy-lift rounded-full px-5 py-3 text-[15px] font-semibold ${
              SOUND_TONE[i % SOUND_TONE.length]
            }`}
          >
            “{q}”
          </span>
        ))}
      </div>
      <p className="mt-8 max-w-xl text-muted-foreground">
        Owners say these to us every week. AI can take a lot of it off you now. Setting it up so you
        can trust it is our job.
      </p>
    </section>
  );
}

export function W2Monday() {
  return (
    <div className="bg-cream">
      <section className={SECTION}>
        <h2 className={`${H2} max-w-3xl`}>
          Picture Monday morning with most of the list{" "}
          <span className={`relative inline-block ${ACCENT}`}>
            already done.
            <Scribble variant="underline" />
          </span>
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] border border-border bg-card p-8">
            <h3 className="text-2xl font-bold tracking-[-0.02em] text-foreground">Monday now</h3>
            <p className="mt-2 text-muted-foreground">
              You open the laptop and it all lands at once.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {W2_MONDAY_NOW.map((t, i) => (
                <li
                  key={t}
                  style={{ transform: `rotate(${i % 2 === 0 ? -1.5 : 1.25}deg)` }}
                  className={`taffy-lift rounded-md px-3.5 py-2 text-sm font-medium text-foreground shadow-xs ${
                    PASTEL_TONE[i % 3]
                  }`}
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[28px] bg-ink p-8 text-primary-foreground">
            <h3 className="text-2xl font-bold tracking-[-0.02em]">Monday with AI doing the work</h3>
            <p className="mt-2 text-primary-foreground/70">
              A short briefing is waiting. A few things need your eye.
            </p>
            <ul className="mt-6 space-y-3">
              {W2_MONDAY_AI.map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-[11px] font-bold text-primary-foreground">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
              <li className="flex items-center gap-3 font-semibold">
                <span className="h-5 w-5 shrink-0 rounded-full border-2 border-primary-foreground/60" />
                Two things for you to decide
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export function W2How() {
  return (
    <section id="how" className={`${SECTION} scroll-mt-24`}>
      <h2 className={H2}>
        How it <span className={ACCENT}>works.</span>
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        AI can do this work now. The hard part is setting it up so it knows your business and you
        can trust what comes back. That part is our job.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {W2_STEPS.map((s, i) => (
          <div key={s.title} className={`taffy-lift rounded-[24px] p-8 ${PASTEL_TONE[i % 3]}`}>
            <span className="taffy-cta flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold">
              {i + 1}
            </span>
            <h3 className="mt-6 text-xl font-bold tracking-[-0.02em] text-foreground">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-foreground/75">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function W2Ways() {
  const sprint = W2_WAYS.sprint;
  const ops = W2_WAYS.ops;
  return (
    <section id="ways" className={`${SECTION} scroll-mt-24`}>
      <h2 className={`${H2} max-w-3xl`}>
        Two ways to get it working. <span className={ACCENT}>You choose</span> who runs it.
      </h2>
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="taffy-lift flex flex-col rounded-[28px] bg-mint p-9 text-foreground">
          <span className="w-fit rounded-full bg-background/80 px-3.5 py-1.5 text-xs font-semibold">
            {sprint.tag}
          </span>
          <p className="mt-6 text-sm font-semibold opacity-80">{sprint.who}</p>
          <h3 className="mt-2 text-4xl font-extrabold tracking-[-0.03em]">{sprint.name}</h3>
          <p className="mt-5 text-lg leading-relaxed opacity-90">{sprint.body}</p>
          <p className="mt-5 text-base opacity-90">
            <span className="font-bold">Right for you if</span> {sprint.fit}
          </p>
          <div className="mt-auto pt-8">
            <p className="text-2xl font-extrabold">{sprint.price}</p>
            <p className="mt-1 text-sm opacity-75">{sprint.note}</p>
            <a
              href={sprint.href}
              className="taffy-cta mt-6 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 font-semibold"
            >
              {sprint.cta}
            </a>
          </div>
        </div>

        <div className="taffy-lift flex flex-col rounded-[28px] bg-ink p-9 text-primary-foreground">
          <span className="w-fit rounded-full bg-primary-foreground/15 px-3.5 py-1.5 text-xs font-semibold">
            {ops.tag}
          </span>
          <p className="mt-6 text-sm font-semibold opacity-80">{ops.who}</p>
          <h3 className="mt-2 text-4xl font-extrabold tracking-[-0.03em]">{ops.name}</h3>
          <p className="mt-5 text-lg leading-relaxed opacity-90">{ops.body}</p>
          <p className="mt-5 text-base opacity-90">
            <span className="font-bold">Right for you if</span> {ops.fit}
          </p>
          <div className="mt-auto pt-8">
            <p className="text-2xl font-extrabold">{ops.price}</p>
            <p className="mt-1 text-sm opacity-75">{ops.note}</p>
            <a
              href={ops.href}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-background px-6 py-3.5 font-semibold text-foreground transition-opacity hover:opacity-90"
            >
              {ops.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function W2Services() {
  return (
    <div className="bg-cream">
      <section className={SECTION}>
        <h2 className={H2}>What your AI employees take on.</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          The work we used to do by hand. Now AI handles it, with a person making sure it's right.
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {W2_SERVICES.map((s, i) => (
            <div key={s.title} className={`taffy-lift rounded-[24px] p-7 ${PASTEL_TONE[i % 4]}`}>
              <h3 className="text-lg font-bold tracking-[-0.02em] text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function W2Stories() {
  const [active, setActive] = useState<"own" | "dfy">("own");
  const tab = active === "own" ? W2_STORY_TABS[0] : W2_STORY_TABS[1];
  return (
    <section className={SECTION}>
      <h2 className={H2}>What owners say once it's running.</h2>
      <div className="mt-12 rounded-[28px] border border-border bg-card p-8 md:p-12">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose client stories">
          {W2_STORY_TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              aria-pressed={active === t.key}
              onClick={() => setActive(t.key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active === t.key
                  ? "bg-ink text-primary-foreground"
                  : "border border-border bg-background text-foreground hover:bg-muted"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <blockquote className="mt-10 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-snug tracking-[-0.025em] text-foreground">
          “{tab.quote}”
        </blockquote>
        <p className="mt-6 text-sm text-muted-foreground">{tab.by}</p>
        <a
          href="/customers"
          className="mt-8 inline-block font-semibold text-foreground underline underline-offset-4"
        >
          See all the client stories
        </a>
      </div>
    </section>
  );
}

export function W2Proof() {
  return (
    <section className={SECTION}>
      <h2 className={`${H2} max-w-3xl`}>
        We did this work <span className={ACCENT}>by hand</span> first.
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        We started in 2014, doing marketing and tech tasks by hand for owners who had no time for
        them. So we know what good looks like, and where AI needs a person watching.
      </p>
      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {W2_STATS.map((s) => (
          <div key={s.value}>
            <p className="text-5xl font-extrabold tracking-[-0.04em] text-foreground">{s.value}</p>
            <p className="mt-2 text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-16 flex flex-col gap-6 border-t border-border pt-10 sm:flex-row sm:items-center">
        <img
          src={IMG.founder}
          alt="Jesseka Foxx, Founder"
          loading="lazy"
          className="h-24 w-24 shrink-0 rounded-full object-cover object-top ring-4 ring-mint"
        />
        <div>
          <blockquote className="text-xl font-semibold leading-snug text-foreground">
            “We help owners stay on top of the AI shift without having to work out all of it alone.”
          </blockquote>
          <p className="mt-3 text-sm text-muted-foreground">Jesseka Foxx, Founder</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
            <a href="/about" className="underline underline-offset-4">
              Read our story
            </a>
            <a href={CALENDLY_URL} className="underline underline-offset-4">
              Book a call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function W2Next() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>Not ready to pick? Start here.</h2>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {W2_NEXT.map((n) => (
          <a
            key={n.title}
            href={n.href}
            className={`taffy-lift rounded-[24px] border p-8 ${
              n.accent
                ? "border-ink bg-ink text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-cream"
            }`}
          >
            <p className="text-xl font-bold tracking-[-0.02em]">{n.title}</p>
            <p
              className={`mt-3 leading-relaxed ${n.accent ? "opacity-80" : "text-muted-foreground"}`}
            >
              {n.body}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

export function W2Faq() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>Questions owners ask us.</h2>
      <div className="mt-12 divide-y divide-border border-y border-border">
        {W2_FAQS.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-foreground [&::-webkit-details-marker]:hidden">
              {f.q}
              <span
                aria-hidden="true"
                className="text-2xl leading-none transition-transform duration-200 group-open:rotate-45"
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

export function W2EndCta() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24">
      <div className="relative isolate overflow-hidden rounded-[32px] bg-ink px-8 py-16 text-primary-foreground md:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-peach opacity-50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-72 w-72 rounded-full bg-mint opacity-40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 top-10 -z-10 h-64 w-64 rounded-full bg-lilac opacity-30 blur-3xl"
        />
        <h2 className="max-w-2xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
          Ready to get the work off your plate?
        </h2>
        <p className="mt-5 max-w-xl text-lg opacity-80">
          Pick the way that suits you, or book a call and we'll help you choose.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <a
            href="#ways"
            className="rounded-full bg-background px-7 py-3.5 font-semibold text-foreground transition-opacity hover:opacity-90"
          >
            See the two ways
          </a>
          <a href={CALENDLY_URL} className="font-semibold underline underline-offset-4">
            Book a call
          </a>
        </div>
      </div>
    </section>
  );
}
