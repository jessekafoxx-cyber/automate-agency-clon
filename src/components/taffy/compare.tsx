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

const alone = [
  "We post when we remember",
  "4–8 videos a month",
  "$6K+ salary, before tools",
  "No idea which video sold",
  "No creator network",
  "Reports? Ad hoc, at best",
  "Hooks written the night before",
];

const withTaffy = [
  "12–40 videos a month",
  "Hooks and scripts written for you",
  "A vetted creator network",
  "Paid social, managed",
  "A report every Monday",
];

export function CompareSection() {
  return (
    <section id="compare" className="relative px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <Reveal className="flex flex-col items-center text-center">
          <div className="relative inline-block">
            {/* Spark accent */}
            <span
              aria-hidden="true"
              className="absolute -left-5 -top-4 flex items-center justify-center sm:-left-6 sm:-top-5"
            >
              <SparkAccent className="rotate-[-10deg] text-orange-500" />
            </span>

            <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-5xl md:text-[56px] lg:text-[62px]">
              Why brands switch
              <br />
              <span className="font-serif font-normal italic">to Taffy</span>
            </h2>
          </div>

          <p className="mt-4 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
            More videos, better hooks and real reporting for less than one in-house hire.
          </p>
        </Reveal>

        {/* Curved dotted transition arrow connecting cards */}
        <div className="relative mx-auto mt-6 hidden max-w-xs justify-center md:flex">
          <svg
            width="120"
            height="32"
            viewBox="0 0 120 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            className="text-neutral-400"
            aria-hidden="true"
          >
            <path d="M 10 24 C 40 4, 80 4, 110 24" />
            <path d="M 102 24 L 110 24 L 108 16" strokeDasharray="none" />
          </svg>
        </div>

        {/* Comparison Cards Grid */}
        <div className="relative mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Card 1: Doing it alone */}
          <Reveal className="h-full">
            <article className="flex h-full flex-col justify-between rounded-[2.25rem] border border-black/[0.06] bg-[#f5f5f7] p-7 shadow-sm sm:p-9">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Doing it alone
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  A freelancer or an in-house hire
                </p>

                {/* Negative points with soft pills */}
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {alone.map((item) => (
                    <div
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-black/[0.04] bg-white/70 px-4 py-2 text-[13.5px] font-medium text-slate-700 shadow-2xs"
                    >
                      <span className="text-[12px] font-bold text-slate-400">✕</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <span className="font-serif text-[17px] font-normal italic text-muted-foreground">
                  Sound familiar?
                </span>
              </div>
            </article>
          </Reveal>

          {/* Central VS Badge */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center lg:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#18181b] text-xs font-bold text-white shadow-lg">
              vs
            </div>
          </div>

          {/* Card 2: With Taffy */}
          <Reveal delay={0.1} className="relative h-full">
            <article className="group relative flex h-full flex-col justify-between overflow-visible rounded-[2.25rem] border border-[#f5ded0] bg-gradient-to-br from-[#fdf4eb] via-[#fef6f0] to-[#fdeee2] p-7 shadow-[0_12px_40px_-15px_rgba(240,210,190,0.5)] sm:p-9">
              {/* 3D Thumbs-up in top right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-5 z-20 select-none text-4xl sm:-right-4 sm:-top-6 sm:text-5xl"
              >
                <Float rotate={10} amplitude={4} duration={4}>
                  <span className="inline-block transform drop-shadow-md">👍</span>
                </Float>
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#18181b] text-[13px] text-orange-400 shadow-xs">
                    ✦
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    With Taffy
                  </h3>
                </div>
                <p className="mt-1 text-sm text-foreground/75">
                  From $2.4K a month, month to month after 90 days
                </p>

                {/* Positive points in white pills */}
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {withTaffy.map((item) => (
                    <div
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/95 px-4 py-2 text-[13.5px] font-medium text-foreground shadow-xs"
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#18181b] text-[9px] font-bold text-white">
                        ✓
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Attached Reel thumbnail overlay */}
              <div className="mt-8 flex justify-end">
                <Float rotate={3} amplitude={3} duration={6} className="w-36 sm:w-44">
                  <div className="relative overflow-hidden rounded-2xl border-2 border-white bg-white shadow-xl">
                    <img
                      src={IMG.postBramble}
                      alt="Bramble reel sold out"
                      width={300}
                      height={400}
                      className="aspect-[3/4] w-full object-cover"
                    />
                    {/* Badge pill */}
                    <div className="absolute left-2 top-2 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-slate-900 shadow-sm">
                      Sold out in 9 days ❤️
                    </div>
                    {/* Footer stats */}
                    <div className="bg-white p-2">
                      <p className="text-[10px] font-semibold text-slate-800">@bramblecoffee</p>
                      <div className="mt-1 flex items-center justify-between text-[9px] text-slate-500">
                        <span>❤️ 41K</span>
                        <span>💬 3.1K</span>
                        <span>↗ 9.2K</span>
                      </div>
                    </div>
                  </div>
                </Float>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Bottom CTA Button */}
        <Reveal delay={0.2} className="mt-12 flex justify-center">
          <Link
            to="/book"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#18181b] px-7 text-[14px] font-medium text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272a] active:scale-[0.98]"
          >
            Book a free strategy call
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
