import { IMG } from "@/lib/site-content";
import { Scribble } from "./Scribble";

const CHECKLIST = [
  "Three video scripts are ready for approval.",
  "Buyers who asked about the program have a reply.",
  "New members have their welcome email and access link.",
  "Your coach has a brief for each onboarding call.",
];

const ACCENT = "font-serif font-normal italic text-sky";

export function HeroSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 md:pt-10">
      <div className="grid items-center gap-12 md:grid-cols-[1.05fr_1fr]">
        <div>
          <span className="pill-label taffy-rise mb-8 flex w-fit">
            AI Work Sprints · AI Operations Manager
          </span>
          <h1
            className="taffy-rise text-[clamp(2.9rem,6.4vw,5.6rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-foreground"
            style={{ animationDelay: "80ms" }}
          >
            Put AI to work on your next{" "}
            <span className={`relative inline-block ${ACCENT}`}>
              launch
              <Scribble variant="circle" />
            </span>{" "}
            and the work that follows.
          </h1>
          <p
            className="taffy-rise mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "160ms" }}
          >
            We use AI to build sales pages, produce campaign content, and manage what happens when
            leads and customers come in. Hire us to finish a specific project or run that part of
            your business week to week.
          </p>
          <div className="taffy-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
            <a
              href="#ways"
              className="taffy-cta inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[15px] font-semibold"
            >
              See the two ways to work with us
            </a>
            <a
              href="#how"
              className="inline-flex items-center justify-center rounded-full border border-border bg-background px-6 py-3.5 text-[15px] font-semibold text-foreground shadow-xs transition-colors hover:bg-muted"
            >
              See how it works
            </a>
          </div>
          <p
            className="taffy-rise mt-6 text-sm text-muted-foreground"
            style={{ animationDelay: "320ms" }}
          >
            <span className="font-semibold text-foreground">Since 2019</span> in marketing and
            operations · Coaches, agencies, ecommerce & nonprofits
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
              <h2 className="text-sm font-bold text-foreground">Ready for launch</h2>
              <span className="text-xs text-muted-foreground">Example handoff</span>
            </div>
            <ul className="space-y-2.5">
              {CHECKLIST.map((item) => (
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

      <div className="mt-24 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-border py-5 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">Experience across</span>
        <span>Coaching companies</span>
        <span aria-hidden>·</span>
        <span>Digital product businesses</span>
        <span aria-hidden>·</span>
        <span>Marketing agencies</span>
        <span aria-hidden>·</span>
        <span>Ecommerce brands</span>
        <span aria-hidden>·</span>
        <span>Nonprofits</span>
      </div>
    </section>
  );
}
