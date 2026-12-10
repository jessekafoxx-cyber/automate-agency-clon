import { Link } from "@tanstack/react-router";
import { IMG } from "@/lib/taffy-content";
import { Float, Reveal } from "./motion";

function SparkAccent({ className = "text-orange-500" }: { className?: string }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="12" y1="2" x2="12" y2="8" />
      <line x1="4" y1="7" x2="8.5" y2="11.5" />
      <line x1="20" y1="7" x2="15.5" y2="11.5" />
    </svg>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden pt-20 pb-8 sm:pt-28 md:pt-36">
      {/* Ambient pastel glow background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-emerald-200/25 blur-3xl" />
        <div className="absolute -right-20 top-40 h-96 w-96 rounded-full bg-orange-200/25 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
        <Reveal>
          {/* Spark Icon */}
          <div className="mb-4 flex justify-center">
            <SparkAccent className="text-orange-500" />
          </div>

          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-5xl md:text-6xl lg:text-[64px]">
            Your next post could
            <br />
            be the one <span className="font-serif font-normal italic">they stop for</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base md:text-lg">
            Book a free 30-minute strategy call. We’ll look at your feed, map your first 90 days and
            show you the hooks we’d test first.
          </p>
        </Reveal>

        {/* CTA Button & Note */}
        <Reveal
          delay={0.1}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <Link
            to="/book"
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#18181b] px-8 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272a] active:scale-[0.98]"
          >
            Book a free strategy call
          </Link>
          <span className="font-serif text-[15px] italic text-muted-foreground">
            free, 30 minutes, no contract
          </span>
        </Reveal>

        {/* 5-Phone Fanned Deck */}
        <div className="relative mt-14 flex w-full max-w-4xl items-end justify-center sm:mt-18">
          {/* Floating badge 1: Over phones 1 & 2 */}
          <div className="absolute -top-6 left-[6%] z-30 hidden sm:block md:left-[12%]">
            <Float rotate={-2} amplitude={4} duration={5}>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.15)] backdrop-blur-xs">
                <span>Booked our call today</span>
                <span className="text-orange-500">✨</span>
              </div>
            </Float>
          </div>

          {/* Floating badge 2: Over Center Phone */}
          <div className="absolute -top-7 left-1/2 z-30 -translate-x-1/2">
            <Float rotate={2} amplitude={4} duration={6}>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-pink-200/80 bg-gradient-to-r from-[#ffe8e8] to-[#ffdada] px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-[0_8px_20px_-6px_rgba(255,160,160,0.4)]">
                <span>🔥</span>
                <span>❤️</span>
                <span>😻</span>
                <span className="text-slate-900 font-extrabold">+12.4K</span>
              </div>
            </Float>
          </div>

          <div className="flex items-end justify-center -space-x-4 sm:-space-x-8 md:-space-x-10">
            {/* Phone 1: Far Left (Halcyon Bathroom Mirror) */}
            <div
              className="relative hidden aspect-[9/16] w-28 shrink-0 overflow-hidden rounded-[1.6rem] border-2 border-white/95 bg-white shadow-[0_12px_32px_-8px_rgba(0,0,0,0.16)] sm:block sm:w-36 md:w-44 lg:w-48"
              style={{
                transform: "rotate(-12deg) translateY(24px)",
                transformOrigin: "bottom center",
                zIndex: 10,
              }}
            >
              <img
                src={IMG.reelHalcyon}
                alt="Reel 1"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute left-2 top-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                ▶ 2.1M
              </div>
            </div>

            {/* Phone 2: Mid Left (Coffee Latte Pour) */}
            <div
              className="relative aspect-[9/16] w-28 shrink-0 overflow-hidden rounded-[1.6rem] border-2 border-white/95 bg-white shadow-[0_14px_36px_-8px_rgba(0,0,0,0.18)] sm:w-36 md:w-44 lg:w-48"
              style={{
                transform: "rotate(-6deg) translateY(8px)",
                transformOrigin: "bottom center",
                zIndex: 15,
              }}
            >
              <img
                src={IMG.reelBramble}
                alt="Reel 2"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute left-2 top-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                ▶ 980K
              </div>
            </div>

            {/* Phone 3: Center (Creator with Ring Light, Tallest) */}
            <div
              className="relative aspect-[9/16] w-32 shrink-0 overflow-hidden rounded-[1.75rem] border-2 border-white/95 bg-white shadow-[0_20px_45px_-10px_rgba(0,0,0,0.22)] sm:w-40 md:w-48 lg:w-52"
              style={{
                transform: "rotate(0deg) translateY(-8px)",
                transformOrigin: "bottom center",
                zIndex: 25,
              }}
            >
              <img
                src={IMG.brandStill}
                alt="Reel 3 Live"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live</span>
              </div>
            </div>

            {/* Phone 4: Mid Right (Fitness Stretching Girl) */}
            <div
              className="relative aspect-[9/16] w-28 shrink-0 overflow-hidden rounded-[1.6rem] border-2 border-white/95 bg-white shadow-[0_14px_36px_-8px_rgba(0,0,0,0.18)] sm:w-36 md:w-44 lg:w-48"
              style={{
                transform: "rotate(6deg) translateY(8px)",
                transformOrigin: "bottom center",
                zIndex: 15,
              }}
            >
              <img
                src={IMG.reelForma}
                alt="Reel 4"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute left-2 top-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                ▶ 1.2M
              </div>
            </div>

            {/* Phone 5: Far Right (Creator Ring Light) */}
            <div
              className="relative hidden aspect-[9/16] w-28 shrink-0 overflow-hidden rounded-[1.6rem] border-2 border-white/95 bg-white shadow-[0_12px_32px_-8px_rgba(0,0,0,0.16)] sm:block sm:w-36 md:w-44 lg:w-48"
              style={{
                transform: "rotate(12deg) translateY(24px)",
                transformOrigin: "bottom center",
                zIndex: 10,
              }}
            >
              <img
                src={IMG.shortA}
                alt="Reel 5"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute left-2 top-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                ▶ 410K
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
