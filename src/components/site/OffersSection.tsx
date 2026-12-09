import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { Scribble } from "./Scribble";

export function OffersSection() {
  return (
    <section id="ways" className="mx-auto max-w-[1200px] scroll-mt-8 px-6 py-24">
      <Reveal>
        <span className="pill-label mb-6 flex w-fit">Two ways to work with us</span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-foreground">
          Two ways to get it working.
          <span className="block">
            <span className="relative inline-block whitespace-nowrap font-serif font-normal italic text-sky">
              You choose
              <Scribble />
            </span>{" "}
            who runs it.
          </span>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {/* Left card: AI Work Sprints (Taffy featured peach/mint hero card style) */}
        <Reveal
          delay={140}
          className="taffy-lift relative isolate flex flex-col overflow-hidden rounded-[32px] border border-white/80 bg-gradient-to-br from-[oklch(0.96_0.045_55)] via-[oklch(0.97_0.03_75)] to-[oklch(0.95_0.04_165)] p-8 shadow-[0_20px_50px_-20px_oklch(0.16_0.005_260_/_0.15)] backdrop-blur-sm md:p-10"
        >
          {/* Decorative badge like 'Most loved' in Taffy */}
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/5 bg-white/90 px-3.5 py-1 text-xs font-bold text-foreground shadow-xs">
              <span className="text-amber-500">⚡</span> Done for you
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/15 bg-emerald-50/90 px-3 py-1 text-xs font-bold text-emerald-800 shadow-xs">
              <span className="text-xs">★★★★★</span> Most loved
            </span>
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-foreground/60">
            We build it for you
          </p>
          <h3 className="mt-1 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.035em] text-foreground">
            AI Work Sprints
          </h3>

          <p className="mt-5 leading-relaxed text-foreground/80">
            Bring us a project you want finished. That could be a service page for your agency, a
            batch of AI spokesperson videos, a customer onboarding flow, or a custom AI skill your
            team can use again.
          </p>

          {/* Feature checklist styled like Taffy plan features */}
          <div className="mt-6 space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-foreground/85 shadow-xs">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/15 text-[10px] font-bold text-emerald-700">
                ✓
              </span>
              Finished deliverable in 5 days
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-foreground/85 shadow-xs ml-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/15 text-[10px] font-bold text-emerald-700">
                ✓
              </span>
              Tested with real buyers
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-foreground/85 shadow-xs">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/15 text-[10px] font-bold text-emerald-700">
                ✓
              </span>
              Full handoff & team walkthrough
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-foreground/80">
            <span className="font-bold text-foreground">A good fit when you can say:</span> “Here’s
            what I need ready for launch.”
          </p>

          <div className="mt-auto flex items-center justify-between gap-4 pt-10">
            <Link to="/ai-work-sprints" className="taffy-cta px-7 py-3.5 text-[15px]">
              See AI Work Sprints
            </Link>
            <span className="hidden font-serif text-sm italic text-foreground/60 sm:inline">
              Monday to Friday delivery
            </span>
          </div>
        </Reveal>

        {/* Right card: AI Operations Manager (Clean white card with subtle haze border, like Taffy's Starter/Scale cards) */}
        <Reveal
          delay={240}
          className="taffy-lift relative isolate flex flex-col overflow-hidden rounded-[32px] border border-black/8 bg-white p-8 shadow-[0_16px_40px_-18px_oklch(0.16_0.005_260_/_0.08)] md:p-10"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/15 bg-purple-50 px-3.5 py-1 text-xs font-bold text-purple-900 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
              Fractional COO &amp; Business Management
            </span>
            <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              Ongoing
            </span>
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-foreground/60">
            We run it for you
          </p>
          <h3 className="mt-1 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.035em] text-foreground">
            AI Operations Manager
          </h3>

          <p className="mt-5 leading-relaxed text-foreground/80">
            Give an operator responsibility for an ongoing part of your business. They run the AI
            tools, manage production, review the output, and keep the work moving as your offers
            change.
          </p>

          {/* Feature checklist styled like Taffy plan features */}
          <div className="mt-6 space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-muted/60 px-3.5 py-1.5 text-xs font-semibold text-foreground/85 shadow-xs">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/15 text-[10px] font-bold text-emerald-700">
                ✓
              </span>
              Weekly production &amp; reviews
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-muted/60 px-3.5 py-1.5 text-xs font-semibold text-foreground/85 shadow-xs ml-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/15 text-[10px] font-bold text-emerald-700">
                ✓
              </span>
              Pipeline &amp; client handoffs
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-muted/60 px-3.5 py-1.5 text-xs font-semibold text-foreground/85 shadow-xs">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/15 text-[10px] font-bold text-emerald-700">
                ✓
              </span>
              Dedicated operator every week
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-foreground/80">
            <span className="font-bold text-foreground">A good fit when you can say:</span> “I need
            someone to own this every week.”
          </p>

          <div className="mt-auto flex items-center justify-between gap-4 pt-10">
            <Link to="/ai-operations-manager" className="taffy-cta px-7 py-3.5 text-[15px]">
              See the AI Operations Manager
            </Link>
            <span className="hidden font-serif text-sm italic text-foreground/60 sm:inline">
              Month to month
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
