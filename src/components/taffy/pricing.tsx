import { Link } from "@tanstack/react-router";
import { IMG } from "@/lib/taffy-content";
import { Float, Reveal } from "./motion";

function SparkAccent({ className = "text-[#f97316]" }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 16L8 8" />
      <path d="M14 17L13 7" />
    </svg>
  );
}

export function PricingPlans() {
  return (
    <section id="pricing" className="scroll-mt-24 px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-5xl md:text-[56px] lg:text-[62px]">
            Simple monthly <span className="font-serif font-normal italic">plans</span>
          </h2>
          <p className="mt-4 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
            Month to month after the first 90 days. Every plan includes strategy, filming and
            editing.
          </p>
        </Reveal>

        {/* Pricing Layout: Left Big Growth Card, Right 2 Stacked Cards */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Growth (Large Featured Plan) */}
          <Reveal className="relative h-full lg:col-span-7">
            <article className="group relative flex h-full flex-col justify-between overflow-visible rounded-[2.5rem] border border-[#f5ded0] bg-gradient-to-br from-[#fdeee4] via-[#fcf1ec] to-[#f2ecfa] p-7 shadow-[0_16px_50px_-20px_rgba(235,200,215,0.5)] sm:p-10">
              {/* 💯 3D Sticker tilted on top-left edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-5 z-20 select-none text-4xl sm:-left-4 sm:-top-6 sm:text-5xl"
              >
                <Float rotate={-15} amplitude={4} duration={5}>
                  <span className="inline-block transform drop-shadow-md">💯</span>
                </Float>
              </div>

              <div>
                {/* Top eyebrow row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-foreground/80">
                    <SparkAccent className="h-3.5 w-3.5 text-orange-500" />
                    <span className="font-serif italic">Most popular</span>
                  </div>

                  {/* Most loved green badge */}
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/60 bg-[#c7ebd1] px-3.5 py-1 text-xs font-semibold text-emerald-950 shadow-2xs">
                    <span className="text-[10px] tracking-widest">★★★★★</span>
                    <span>Most loved</span>
                  </div>
                </div>

                {/* Title & subtitle */}
                <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Growth
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  For brands ready to grow every week.
                </p>

                {/* Price */}
                <div className="mt-8 flex items-baseline">
                  <span className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
                    $4,800
                  </span>
                  <span className="ml-1.5 font-serif text-3xl font-normal italic text-muted-foreground sm:text-4xl">
                    /month
                  </span>
                </div>

                {/* Features & vertical phone mockup row */}
                <div className="mt-8 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                  {/* Left 2 columns of feature pills */}
                  <div className="grid grid-cols-1 gap-2.5 sm:col-span-8 sm:grid-cols-2">
                    {[
                      "24 short-form videos",
                      "3 platforms",
                      "4 creator ads",
                      "Community replies",
                      "Weekly report",
                    ].map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2 rounded-full border border-black/[0.05] bg-white/90 px-3.5 py-2 text-xs font-semibold text-foreground shadow-2xs"
                      >
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Right: Phone mockup */}
                  <div className="flex justify-center sm:col-span-4 sm:justify-end">
                    <Float rotate={2} amplitude={3} duration={6} className="w-28 sm:w-32">
                      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.25rem] border-2 border-white bg-white shadow-xl">
                        <img
                          src={IMG.reelVela}
                          alt="Growth plan reel"
                          width={240}
                          height={420}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute left-1.5 top-1.5 rounded-full bg-black/70 px-2 py-0.5 text-[9px] font-bold text-white backdrop-blur-md">
                          24 / month
                        </div>
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 text-left">
                          <p className="text-[9px] font-medium text-white">@velastudio</p>
                        </div>
                      </div>
                    </Float>
                  </div>
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/book"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#18181b] px-8 text-[15px] font-medium text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272a] active:scale-[0.98]"
                >
                  Choose Growth
                </Link>
                <span className="font-serif text-[15px] italic text-muted-foreground">
                  Most brands start here
                </span>
              </div>
            </article>
          </Reveal>

          {/* Right Column: Starter on top, Scale on bottom */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Starter Plan */}
            <Reveal delay={0.1} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-[2.25rem] border border-black/[0.06] bg-white p-7 shadow-sm sm:p-8">
                <div>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        Starter
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        For brands starting to post with intent.
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        $2,400
                      </span>
                      <span className="font-serif text-lg italic text-muted-foreground">/mo</span>
                    </div>
                  </div>

                  {/* Feature pills */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {[
                      "12 short-form videos",
                      "2 platforms",
                      "Captions & posting",
                      "Monthly report",
                    ].map((f) => (
                      <div
                        key={f}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.04] bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-2xs"
                      >
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    to="/book"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-[#18181b] px-6 text-sm font-medium text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272a] active:scale-[0.98]"
                  >
                    Start with Starter
                  </Link>
                </div>
              </article>
            </Reveal>

            {/* Scale Plan */}
            <Reveal delay={0.15} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-[2.25rem] border border-black/[0.06] bg-white p-7 shadow-sm sm:p-8">
                <div>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        Scale
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        For brands putting budget behind winners.
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        $8,500
                      </span>
                      <span className="font-serif text-lg italic text-muted-foreground">/mo</span>
                    </div>
                  </div>

                  {/* Feature pills */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {[
                      "40 short-form videos",
                      "All platforms",
                      "10 creator ads",
                      "Paid social management",
                      "Dedicated strategist",
                    ].map((f) => (
                      <div
                        key={f}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.04] bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-2xs"
                      >
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    to="/book"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-[#18181b] px-6 text-sm font-medium text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272a] active:scale-[0.98]"
                  >
                    Talk to us
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
