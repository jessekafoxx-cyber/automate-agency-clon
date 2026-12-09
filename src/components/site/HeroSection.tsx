import { IMG } from "@/lib/site-content";
import { Scribble } from "./Scribble";

const CHECKLIST = [
  "Three video scripts are ready for approval.",
  "Buyers who asked about the program have a reply.",
  "New members have their welcome email and access link.",
  "Your coach has a brief for each onboarding call.",
];

export function HeroSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 md:pt-10">
      <div className="grid items-center gap-12 md:grid-cols-[1.05fr_1fr]">
        <div>
          <span className="pill-label mb-8 flex w-fit">
            AI Work Sprints · AI Operations Manager
          </span>
          <h1 className="text-[clamp(2.9rem,6.4vw,5.6rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-foreground">
            Put AI to work on your next{" "}
            <span className="relative inline-block font-serif font-normal italic text-sky">
              launch
              <Scribble variant="circle" />
            </span>{" "}
            and the work that follows.
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            We use AI to build sales pages, produce campaign content, and manage what happens when
            leads and customers come in. Hire us to finish a specific project or run that part of
            your business week to week.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#ways"
              className="rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              See the two ways to work with us
            </a>
            <a
              href="#how"
              className="rounded-full border border-border px-6 py-3.5 text-[15px] font-semibold text-foreground transition-colors hover:bg-muted"
            >
              See how it works
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[28px] bg-cream">
            <img
              src={IMG.founder}
              alt="Jesseka Foxx, Founder"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <span className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1 text-sm font-semibold text-foreground shadow-xs">
              Jesseka Foxx, Founder
            </span>
          </div>
          <div className="absolute -bottom-6 -left-4 w-[78%] rounded-2xl border border-border bg-background p-5 shadow-xl md:-left-10">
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

      <p className="mt-24 border-y border-border py-5 text-sm text-muted-foreground">
        Marketing and operations experience across agencies, coaching companies, digital product
        businesses, ecommerce brands, and nonprofits since 2019.
      </p>
    </section>
  );
}
