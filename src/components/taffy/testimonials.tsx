import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IMG } from "@/lib/taffy-content";
import { Marquee, Reveal, ease } from "./motion";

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

const clientStories = [
  {
    id: "halcyon",
    name: "Priya Nair",
    role: "Founder · @halcyonskin",
    platform: "TikTok · Halcyon Skin",
    stat: "212K",
    statLabel: "followers in 6 months",
    quote:
      "We went from 8.4K to 212K followers in six months, and we finally know which videos actually sell.",
    img: IMG.postPriya,
    theme: {
      bg: "bg-[#eaf5ee]",
      border: "border-[#d5ebd9]",
      glow: "rgba(200,235,210,0.5)",
    },
  },
  {
    id: "bramble",
    name: "Elena Ruiz",
    role: "Founder · @bramblecoffee",
    platform: "Instagram · Bramble Coffee",
    stat: "41",
    statLabel: "orders from one Reel",
    quote:
      "Three Reels a week that actually sell. Our best month on Instagram was 41 orders from a single video.",
    img: IMG.postBramble,
    theme: {
      bg: "bg-[#fdf2e8]",
      border: "border-[#fae1cd]",
      glow: "rgba(245,220,200,0.5)",
    },
  },
  {
    id: "forma",
    name: "Jordan Hale",
    role: "Head of Growth · @formafitness",
    platform: "YouTube · Forma Fitness",
    stat: "100K",
    statLabel: "subscribers in 120 days",
    quote:
      "Zero to 100K subscribers in four months. The weekly report tells us exactly which hooks to double down on.",
    img: IMG.postForma,
    theme: {
      bg: "bg-[#eeeef8]",
      border: "border-[#dedef6]",
      glow: "rgba(220,220,245,0.5)",
    },
  },
  {
    id: "marlow",
    name: "Maya Chen",
    role: "Head of Brand · @marlowfootwear",
    platform: "Instagram · Marlow Footwear",
    stat: "3.2×",
    statLabel: "ROAS on creator ads",
    quote:
      "Creator ads beat our studio shoots on ROAS at a third of the cost, so we moved half the shoot budget.",
    img: IMG.postMaya,
    theme: {
      bg: "bg-[#fcf0f3]",
      border: "border-[#f7dde4]",
      glow: "rgba(245,215,225,0.5)",
    },
  },
];

const tickerCards = [
  {
    name: "Theo Banks",
    handle: "@oaklineoutdoor",
    quote: "Community replies went from days to minutes, and followers noticed.",
    face: IMG.faceStrategist,
  },
  {
    name: "Hannah Price",
    handle: "@kindredpet",
    quote: "First 1M-view Short in week three. Month to month, no lock-in.",
    face: IMG.faceHannah,
  },
  {
    name: "Leo Marsh",
    handle: "@saltwellco",
    quote: "Creator ads beat our studio shoots on ROAS, at a third of the cost.",
    face: IMG.faceLeo,
  },
  {
    name: "Elena Ruiz",
    handle: "@bramblecoffee",
    quote: "Three Reels a week that actually sell. One video brought in 41 orders.",
    face: IMG.faceBramble,
  },
  {
    name: "Priya Nair",
    handle: "@halcyonskin",
    quote: "We stopped guessing hooks. Every post now ships with a reason.",
    face: IMG.facePriya,
  },
  {
    name: "Jordan Hale",
    handle: "@formafitness",
    quote: "Zero to 100K subscribers in four months. The weekly report is gold.",
    face: IMG.faceJordan,
  },
];

export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStory = clientStories[activeIdx] ??
    clientStories[0] ?? {
      id: "fallback",
      name: "Elena Ruiz",
      role: "Founder · @bramblecoffee",
      platform: "Instagram · Bramble Coffee",
      stat: "41",
      statLabel: "orders from one Reel",
      quote:
        "Three Reels a week that actually sell. Our best month on Instagram was 41 orders from a single video.",
      img: IMG.postBramble,
      face: IMG.faceBramble,
      theme: { bg: "bg-[#fef8f4]", border: "border-[#f5dfd2]", badge: "bg-[#f5e4d7]" },
    };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      {/* Massive Faded Serif Watermark Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 select-none overflow-hidden whitespace-nowrap text-center opacity-[0.035]"
      >
        <span className="font-serif text-[110px] font-normal tracking-tight text-foreground sm:text-[160px] md:text-[210px] lg:text-[270px]">
          Kind words from brands we grew
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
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
              Brands that stopped the <span className="font-serif font-normal italic">scroll</span>
            </h2>
          </div>
        </Reveal>

        {/* Tab switcher buttons for the 4 brand case studies */}
        <Reveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-2">
          {clientStories.map((story, i) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveIdx(i)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-tight transition-all duration-200 ${
                activeIdx === i
                  ? "bg-[#18181b] text-white shadow-md"
                  : "border border-black/[0.08] bg-white/90 text-slate-700 hover:bg-white"
              }`}
            >
              {story.platform.split("·")[1]?.trim() ?? story.name}
            </button>
          ))}
        </Reveal>

        {/* Big Featured Testimonial Card */}
        <div className="mx-auto mt-10 max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeStory.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease }}
              className={`overflow-hidden rounded-[2.5rem] border ${activeStory.theme.border} ${activeStory.theme.bg} p-6 shadow-xl sm:p-10 md:p-12`}
            >
              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
                {/* Left: Portrait / video preview */}
                <div className="relative mx-auto w-full max-w-[280px] md:col-span-5 md:max-w-none">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border-2 border-white bg-white shadow-lg">
                    <img
                      src={activeStory.img}
                      alt={activeStory.name}
                      width={450}
                      height={600}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Right: Story details */}
                <div className="flex flex-col justify-between md:col-span-7">
                  <div>
                    {/* Platform pill */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/80 px-3.5 py-1 text-xs font-medium text-slate-700">
                      <span>{activeStory.platform}</span>
                    </div>

                    {/* Stat */}
                    <div className="mt-5 flex items-baseline gap-3">
                      <span className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                        {activeStory.stat}
                      </span>
                      <span className="font-serif text-3xl font-normal italic text-foreground sm:text-4xl lg:text-5xl">
                        {activeStory.statLabel}
                      </span>
                    </div>

                    {/* Quote */}
                    <blockquote className="mt-6 text-lg leading-relaxed text-slate-800 sm:text-xl md:text-2xl">
                      “{activeStory.quote}”
                    </blockquote>
                  </div>

                  {/* Founder & 5 Stars */}
                  <div className="mt-8 flex flex-wrap items-center justify-between border-t border-black/[0.06] pt-6">
                    <div>
                      <p className="font-semibold text-foreground text-[16px]">
                        {activeStory.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{activeStory.role}</p>
                    </div>

                    {/* 5 black stars */}
                    <div className="flex gap-1 text-[13px] text-slate-900" aria-label="5 stars">
                      ★★★★★
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Marquee review cards underneath */}
        <div className="mt-16 flex flex-col gap-4">
          <Marquee duration={55}>
            {tickerCards.slice(0, 3).map((c) => (
              <figure
                key={c.handle}
                className="flex w-72 shrink-0 flex-col gap-3 rounded-[1.75rem] border border-black/[0.06] bg-white p-5 shadow-xs"
              >
                <div className="flex gap-0.5 text-xs text-slate-900">★★★★★</div>
                <blockquote className="text-xs leading-relaxed text-foreground">
                  “{c.quote}”
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-2.5 pt-2">
                  <img
                    src={c.face}
                    alt={c.name}
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-xs font-semibold text-foreground">{c.name}</p>
                    <p className="text-[10px] text-muted-foreground">{c.handle}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </Marquee>

          <Marquee duration={60} reverse>
            {tickerCards.slice(3).map((c) => (
              <figure
                key={c.handle}
                className="flex w-72 shrink-0 flex-col gap-3 rounded-[1.75rem] border border-black/[0.06] bg-white p-5 shadow-xs"
              >
                <div className="flex gap-0.5 text-xs text-slate-900">★★★★★</div>
                <blockquote className="text-xs leading-relaxed text-foreground">
                  “{c.quote}”
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-2.5 pt-2">
                  <img
                    src={c.face}
                    alt={c.name}
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-xs font-semibold text-foreground">{c.name}</p>
                    <p className="text-[10px] text-muted-foreground">{c.handle}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
