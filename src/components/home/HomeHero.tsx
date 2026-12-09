import { CALENDLY_URL } from "@/lib/site-content";

const CLIPS = [
  { label: "Script 01", status: "Approved", tone: 38, height: "h-36" },
  { label: "Script 02", status: "Review", tone: 26, height: "h-44" },
  { label: "Reply draft", status: "Flagged", tone: 18, height: "h-32" },
  { label: "Welcome email", status: "Sent", tone: 32, height: "h-40" },
];

const CHECKLIST = [
  "Three video scripts are ready for approval.",
  "Buyers who asked about the program have a reply.",
  "New members have their welcome email and access link.",
  "Your coach has a brief for each onboarding call.",
];

const CATEGORIES = [
  "Coaching companies",
  "Digital product businesses",
  "Marketing agencies",
  "Ecommerce brands",
  "Nonprofits",
];

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink font-body text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 60% at 14% 0%, color-mix(in oklab, var(--brand) 62%, transparent) 0%, transparent 70%), radial-gradient(40% 50% at 100% 100%, color-mix(in oklab, var(--brand) 28%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="mx-auto grid max-w-[1280px] items-center gap-16 px-6 pb-24 pt-36 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-cream/70">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
            AI Work Sprints · AI Operations Manager
          </p>
          <h1 className="mt-8 font-display text-[clamp(3.25rem,7.2vw,6.75rem)] leading-[0.92] tracking-[-0.02em]">
            Put AI to work on your next <em className="text-lime">launch</em> and the work that
            follows.
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-cream/70">
            We use AI to build sales pages, produce campaign content, and manage what happens when
            leads and customers come in. Hire us to finish a specific project or run that part of
            your business week to week.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#offers"
              className="rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              See the two ways to work with us
            </a>
            <a
              href="#how"
              className="rounded-full border border-cream/20 px-6 py-3.5 text-[15px] font-semibold text-cream transition-colors hover:bg-cream/10"
            >
              See how it works
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[28px] border border-cream/10 bg-cream/[0.04] p-3 backdrop-blur-sm">
            <div className="grid grid-cols-4 gap-2.5">
              {CLIPS.map((c) => (
                <div
                  key={c.label}
                  className={`${c.height} flex flex-col justify-between rounded-2xl border border-cream/10 p-3`}
                  style={{
                    background: `linear-gradient(170deg, color-mix(in oklab, var(--brand) ${c.tone}%, transparent), var(--ink))`,
                  }}
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cream/90 text-[9px] text-ink">
                    ▶
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold leading-tight text-cream">{c.label}</p>
                    <p className="text-[10px] text-cream/55">{c.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative -mt-8 ml-6 rounded-3xl bg-cream p-6 text-ink shadow-2xl md:ml-12">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-bold">Ready for launch</h2>
              <span className="text-xs text-ink/55">Example handoff</span>
            </div>
            <ul className="space-y-3">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] leading-snug">
                  <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-lime">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={CALENDLY_URL}
              className="mt-6 inline-block text-sm font-semibold underline underline-offset-4"
            >
              Book a call about your launch →
            </a>
          </div>
        </div>
      </div>

      <div className="border-y border-cream/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-6 py-6 md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-sm text-cream/55">
            Marketing and operations experience since 2019
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-2xl italic text-cream/85">
            {CATEGORIES.map((c, i) => (
              <li key={c} className="flex items-center gap-6">
                {i > 0 && (
                  <span className="text-lime" aria-hidden="true">
                    •
                  </span>
                )}
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
