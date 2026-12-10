import { motion } from "framer-motion";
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

export function ProcessSection() {
  return (
    <section id="process" className="relative overflow-hidden px-4 py-20 sm:px-6 md:px-8 md:py-28">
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
              From first call to
              <br />
              first viral <span className="font-serif font-normal italic">in 90 days</span>
            </h2>
          </div>

          <p className="mt-4 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
            Four steps, each one building on the last. You spend about an hour a week with us.
          </p>

          <div className="mt-7">
            <Link
              to="/book"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#18181b] px-7 text-[14px] font-medium text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272a] active:scale-[0.98]"
            >
              Book a free strategy call
            </Link>
          </div>
        </Reveal>

        {/* Floating decor row above step cards */}
        <div className="relative mt-12 sm:mt-16">
          <div className="relative mb-6 hidden h-24 items-end justify-between px-4 lg:flex">
            {/* Left: Floating tilted phone preview for step 1 */}
            <Float
              rotate={-8}
              amplitude={4}
              duration={5.5}
              className="relative -bottom-4 left-4 z-20 w-28 shrink-0"
            >
              <div className="relative aspect-[9/16] overflow-hidden rounded-[1.25rem] border-2 border-white bg-white shadow-[0_16px_36px_-12px_rgba(0,0,0,0.18)]">
                <img
                  src={IMG.reelForma}
                  alt="Forma Fitness reel"
                  width={280}
                  height={500}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Live</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2 text-left">
                  <p className="text-[10px] font-semibold leading-tight text-white">
                    @formafitness
                  </p>
                  <p className="text-[9px] text-white/80">62M views</p>
                </div>
              </div>
            </Float>

            {/* Middle: First 100K-view post pill */}
            <Reveal delay={0.2} className="relative bottom-4 left-6 z-10">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white/95 px-4 py-1.5 text-xs font-semibold tracking-tight text-foreground shadow-[0_8px_20px_-6px_rgba(0,0,0,0.1)] backdrop-blur-md">
                <span>First 100K-view post in week 3</span>
                <span>✨</span>
              </div>
            </Reveal>

            {/* Right: Curved arrow & hand-drawn label */}
            <div className="relative bottom-3 right-28 flex items-center gap-2">
              <span className="font-serif text-[17px] font-normal italic text-muted-foreground">
                Halcyon Skin, month by month
              </span>
              <svg
                width="28"
                height="22"
                viewBox="0 0 32 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-orange-500"
                aria-hidden="true"
              >
                <path d="M 4 4 C 18 4, 26 10, 24 20" />
                <path d="M 18 16 L 24 20 L 28 14" />
              </svg>
            </div>
          </div>

          {/* 4 Step Cards aligned at bottom with progressive stepped heights */}
          <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Step 01: Audit & strategy (Mint Green) */}
            <Reveal delay={0.05} className="h-full">
              <article className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[2.25rem] border border-[#d6ebd9] bg-[#eaf5ee] p-7 shadow-[0_12px_36px_-15px_rgba(200,235,210,0.4)] transition-all duration-300 hover:border-[#bfe3c5] sm:min-h-[320px]">
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-[44px] font-bold leading-none tracking-tight text-foreground sm:text-[48px]">
                      01
                    </span>
                    <span className="font-serif text-[15px] font-normal italic text-foreground/75">
                      Week 1
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-[22px] font-semibold tracking-[-0.02em] text-foreground">
                    Audit & strategy
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-foreground/70">
                    We audit your profiles, competitors and comments, then set content pillars and
                    goals.
                  </p>
                </div>

                <div className="mt-8">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white/95 px-3.5 py-1.5 text-xs font-semibold tracking-tight text-foreground shadow-xs">
                    <span className="text-[13px] font-bold text-foreground">↑</span>
                    <span>8.4K followers</span>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Step 02: Hooks & scripts (Warm Peach) */}
            <Reveal delay={0.1} className="h-full">
              <article className="group relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[2.25rem] border border-[#fae2ce] bg-[#fef1e6] p-7 shadow-[0_12px_36px_-15px_rgba(245,220,200,0.45)] transition-all duration-300 hover:border-[#f5d0b4] sm:min-h-[350px]">
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-[44px] font-bold leading-none tracking-tight text-foreground sm:text-[48px]">
                      02
                    </span>
                    <span className="font-serif text-[15px] font-normal italic text-foreground/75">
                      Week 2
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-[22px] font-semibold tracking-[-0.02em] text-foreground">
                    Hooks & scripts
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-foreground/70">
                    Thirty hooks and the first scripts, written for how your audience actually
                    talks.
                  </p>
                </div>

                <div className="mt-8">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white/95 px-3.5 py-1.5 text-xs font-semibold tracking-tight text-foreground shadow-xs">
                    <span className="text-[13px] font-bold text-foreground">↑</span>
                    <span>21K followers</span>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Step 03: Shoot & edit (Ice Blue) */}
            <Reveal delay={0.15} className="h-full">
              <article className="group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[2.25rem] border border-[#d6eaf7] bg-[#e9f3fa] p-7 shadow-[0_12px_36px_-15px_rgba(200,225,245,0.45)] transition-all duration-300 hover:border-[#bfdef2] sm:min-h-[385px]">
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-[44px] font-bold leading-none tracking-tight text-foreground sm:text-[48px]">
                      03
                    </span>
                    <span className="font-serif text-[15px] font-normal italic text-foreground/75">
                      Every week
                    </span>
                  </div>

                  {/* Highlight pill in the middle */}
                  <div className="mt-5">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#18181b] px-3.5 py-1 text-[11px] font-medium text-white shadow-sm">
                      <span className="text-[9px]">▶</span>
                      <span>2.1M views on one reel</span>
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-[22px] font-semibold tracking-[-0.02em] text-foreground">
                    Shoot & edit
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-foreground/70">
                    Half-day shoots, creator footage and fast edits with captions and sound.
                  </p>
                </div>

                <div className="mt-8">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white/95 px-3.5 py-1.5 text-xs font-semibold tracking-tight text-foreground shadow-xs">
                    <span className="text-[13px] font-bold text-foreground">↑</span>
                    <span>64K followers</span>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Step 04: Post, test, scale (Soft Lilac with Rocket) */}
            <Reveal delay={0.2} className="h-full">
              <article className="group relative flex min-h-[390px] flex-col justify-between overflow-visible rounded-[2.25rem] border border-[#e2dbf5] bg-[#f0ecf9] p-7 shadow-[0_12px_36px_-15px_rgba(225,215,245,0.5)] transition-all duration-300 hover:border-[#d0c5ee] sm:min-h-[420px]">
                {/* 3D Rocket floating over top right */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -top-5 z-20 select-none text-4xl sm:-right-4 sm:-top-6 sm:text-5xl"
                >
                  <Float rotate={30} amplitude={5} duration={4.5}>
                    <span className="inline-block transform drop-shadow-md">🚀</span>
                  </Float>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-[44px] font-bold leading-none tracking-tight text-foreground sm:text-[48px]">
                      04
                    </span>
                    <span className="font-serif text-[15px] font-normal italic text-foreground/75">
                      Every day
                    </span>
                  </div>

                  {/* Reaction Pill with ❤️ 🔥 🥰 +41K */}
                  <div className="mt-5">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-pink-200/60 bg-gradient-to-r from-rose-100/90 via-pink-100/90 to-amber-100/90 px-3.5 py-1 shadow-xs backdrop-blur-md">
                      <span className="text-[13px] leading-none">❤️</span>
                      <span className="text-[13px] leading-none">🔥</span>
                      <span className="text-[13px] leading-none">🥰</span>
                      <span className="pl-1 text-[11px] font-bold tracking-tight text-foreground">
                        +41K
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-[22px] font-semibold tracking-[-0.02em] text-foreground">
                    Post, test, scale
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-foreground/70">
                    We post, reply, test hooks and put budget behind the winners.
                  </p>
                </div>

                <div className="mt-8">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#18181b] px-3.5 py-1.5 text-xs font-semibold tracking-tight text-white shadow-xs">
                    <span className="text-[13px] font-bold text-white">↑</span>
                    <span>212K followers</span>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>

        {/* Bottom "Your week" schedule row */}
        <Reveal
          delay={0.25}
          className="mt-14 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          <span className="font-serif text-[17px] font-normal italic text-foreground/80">
            Your week:
          </span>
          <span className="rounded-full border border-emerald-200/70 bg-[#dcf0e2] px-3.5 py-1.5 text-xs font-semibold text-emerald-950 shadow-2xs">
            Mon <span className="font-normal text-emerald-800">shoot</span>
          </span>
          <span className="rounded-full border border-amber-200/70 bg-[#fde7d4] px-3.5 py-1.5 text-xs font-semibold text-amber-950 shadow-2xs">
            Wed <span className="font-normal text-amber-800">edit</span>
          </span>
          <span className="rounded-full border border-sky-200/70 bg-[#d8ecf9] px-3.5 py-1.5 text-xs font-semibold text-sky-950 shadow-2xs">
            Fri <span className="font-normal text-sky-800">approve</span>
          </span>
          <span className="rounded-full border border-purple-200/70 bg-[#e6dff6] px-3.5 py-1.5 text-xs font-semibold text-purple-950 shadow-2xs">
            Daily <span className="font-normal text-purple-800">post & reply</span>
          </span>
        </Reveal>
      </div>
    </section>
  );
}
