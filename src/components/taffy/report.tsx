import { useState } from "react";
import { motion } from "framer-motion";
import { IMG } from "@/lib/taffy-content";
import { CountUp, Reveal, ease } from "./motion";

const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

const sources = [
  { label: "TikTok", pct: 54, color: "bg-[#18181b]" },
  { label: "Instagram", pct: 28, color: "bg-pink-400" },
  { label: "YouTube", pct: 12, color: "bg-emerald-400" },
  { label: "LinkedIn", pct: 6, color: "bg-sky-400" },
];

const topPosts = [
  {
    rank: 1,
    img: IMG.postHalcyon,
    views: "2.1M",
    title: "3 steps to glass skin",
    rankBg: "bg-[#f97316] text-white",
  },
  {
    rank: 2,
    img: IMG.postMascara,
    views: "1.4M",
    title: "The 10-second mascara trick",
    rankBg: "bg-white text-slate-900 shadow-sm",
  },
  {
    rank: 3,
    img: IMG.post50,
    views: "864K",
    title: "What I’d buy with $50",
    rankBg: "bg-white text-slate-900 shadow-sm",
  },
];

export function ReportSection() {
  const [activeTab, setActiveTab] = useState<"Week" | "Month" | "Year">("Month");

  return (
    <section id="report" className="px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Top center pill button */}
        <Reveal className="flex justify-center">
          <a
            href="#results"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#18181b] px-6 text-[14px] font-medium text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272a] active:scale-[0.98]"
          >
            See a sample report
          </a>
        </Reveal>

        {/* Dashboard Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Top-Left: Large Dark Follower Growth Card */}
          <Reveal className="relative lg:col-span-8">
            {/* Floating pill resting on top border */}
            <div className="absolute -top-4 left-1/2 z-20 -translate-x-1/2 sm:-top-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.15)]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#18181b] text-[10px] text-white">
                  ↗
                </span>
                <span className="text-xs font-semibold text-foreground">Report sent</span>
                <span className="text-xs text-muted-foreground">Monday 9:00</span>
                <span className="hidden text-muted-foreground/50 sm:inline">·</span>
                <span className="hidden text-xs text-muted-foreground sm:inline">
                  Halcyon Skin · November recap is in your inbox
                </span>
              </div>
            </div>

            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2.5rem] bg-[#141416] p-6 text-white shadow-xl sm:p-9">
              {/* Header inside card */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs font-medium text-neutral-400">
                  Halcyon Skin · Follower growth
                </p>
                {/* Time toggle pill */}
                <div className="flex rounded-full bg-white/10 p-1 text-xs">
                  {(["Week", "Month", "Year"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-full px-3 py-1 font-medium transition-all ${
                        activeTab === tab
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Stat */}
              <div className="mt-6 flex flex-wrap items-baseline gap-3">
                <div className="flex items-baseline">
                  <span className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
                    <CountUp to={212} suffix="K" />
                  </span>
                  <span className="ml-2 font-serif text-4xl font-normal italic text-white sm:text-5xl md:text-6xl">
                    followers
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                  ▲ 25× since May
                </span>
              </div>

              {/* Follower Growth Chart */}
              <div className="relative mt-8 h-56 w-full sm:h-64">
                <svg
                  viewBox="0 0 680 200"
                  fill="none"
                  className="h-full w-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22c55e" stopOpacity="0.25" />
                      <stop offset="70%" stopColor="#22c55e" stopOpacity="0.05" />
                      <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Gradient area */}
                  <path
                    d="M 20 170 Q 120 166 180 152 T 320 132 T 420 90 T 520 62 T 620 20 L 620 200 L 20 200 Z"
                    fill="url(#growthFill)"
                  />

                  {/* Animated curve line */}
                  <motion.path
                    d="M 20 170 Q 120 166 180 152 T 320 132 T 420 90 T 520 62 T 620 20"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, ease }}
                  />

                  {/* Milestone dots along line */}
                  {[
                    { cx: 70, cy: 168 },
                    { cx: 175, cy: 153 },
                    { cx: 280, cy: 139 },
                    { cx: 380, cy: 110 },
                    { cx: 485, cy: 75 },
                  ].map((p, idx) => (
                    <circle key={idx} cx={p.cx} cy={p.cy} r="3" fill="#ffffff" />
                  ))}

                  {/* Peak glowing amber dot */}
                  <circle cx="620" cy="20" r="10" fill="#f97316" fillOpacity="0.3" />
                  <circle cx="620" cy="20" r="5" fill="#f97316" stroke="#ffffff" strokeWidth="2" />
                </svg>

                {/* Tooltip Card floating near September point */}
                <div className="absolute left-[34%] top-[12%] z-20 sm:left-[38%]">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="flex items-center gap-2.5 rounded-2xl border border-black/10 bg-white p-1.5 pr-4 shadow-xl"
                  >
                    <img
                      src={IMG.postHalcyon}
                      alt="Glass skin reel"
                      width={36}
                      height={36}
                      className="h-9 w-9 rounded-xl object-cover"
                    />
                    <div>
                      <p className="text-[12px] font-bold text-slate-900 leading-tight">
                        Glass skin reel
                      </p>
                      <p className="text-[10px] text-slate-500">▶ 2.1M views · Sep 3</p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Month Axis */}
              <div className="mt-4 flex justify-between border-t border-white/10 pt-3 text-[11px] text-neutral-400">
                {months.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Top-Right: Views this month & Avg watch time */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            {/* Card 1: Views this month (Peach) */}
            <Reveal delay={0.1} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-[2.25rem] border border-[#fae0cb] bg-gradient-to-br from-[#fdf2e8] via-[#fdefdf] to-[#fce8d5] p-6 shadow-sm sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">Views this month</span>
                  <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-emerald-600 shadow-2xs">
                    ▲ 32%
                  </span>
                </div>

                <div className="my-5 flex items-end justify-between">
                  <div>
                    <span className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
                      <CountUp to={4.8} decimals={1} />
                    </span>
                    <span className="font-serif text-5xl font-normal italic text-foreground sm:text-6xl">
                      M
                    </span>
                  </div>

                  {/* Rising sparkline */}
                  <div className="h-10 w-28">
                    <svg viewBox="0 0 100 40" className="h-full w-full" fill="none">
                      <path
                        d="M 5 35 Q 30 32 50 24 T 80 18 T 95 8"
                        stroke="#18181b"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>

                <p className="text-xs text-slate-600">Up from 3.6M in October</p>
              </article>
            </Reveal>

            {/* Card 2: Avg watch time (Clean White) */}
            <Reveal delay={0.15} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-[2.25rem] border border-black/[0.06] bg-white p-6 shadow-sm sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">Avg watch time</span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-600 shadow-2xs">
                    ▲ 2.1s
                  </span>
                </div>

                <div className="my-5 flex items-center justify-between">
                  <div>
                    <span className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
                      <CountUp to={14.6} decimals={1} />
                    </span>
                    <span className="font-serif text-5xl font-normal italic text-foreground sm:text-6xl">
                      s
                    </span>
                  </div>

                  {/* Circular progress ring (71%) */}
                  <div className="relative flex h-14 w-14 items-center justify-center">
                    <svg className="h-14 w-14 -rotate-90" viewBox="0 0 48 48">
                      <circle
                        cx="24"
                        cy="24"
                        r="18"
                        className="stroke-slate-200"
                        strokeWidth="4"
                        fill="transparent"
                      />
                      <circle
                        cx="24"
                        cy="24"
                        r="18"
                        className="stroke-slate-900"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="transparent"
                        strokeDasharray={113}
                        strokeDashoffset={113 * (1 - 0.71)}
                      />
                    </svg>
                  </div>
                </div>

                <p className="text-xs text-slate-600">71% of viewers watch to the end</p>
              </article>
            </Reveal>
          </div>

          {/* Bottom Row: Top Posts (span-6), Where views came from (span-3), Filming next week (span-3) */}

          {/* Bottom-Left: Top posts this month */}
          <Reveal delay={0.2} className="h-full lg:col-span-6">
            <article className="flex h-full flex-col justify-between rounded-[2.25rem] border border-black/[0.06] bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-baseline justify-between pb-4">
                <h3 className="text-[15px] font-bold text-foreground">Top posts this month</h3>
                <span className="font-serif text-[13px] italic text-muted-foreground">
                  the ones to remake
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {topPosts.map((post) => (
                  <div
                    key={post.title}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-black/[0.05] bg-slate-50/50 p-2 transition-all hover:bg-slate-100/60"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                      <img
                        src={post.img}
                        alt={post.title}
                        width={300}
                        height={225}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Rank badge */}
                      <span
                        className={`absolute left-2 top-2 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${post.rankBg}`}
                      >
                        {post.rank}
                      </span>
                    </div>

                    <div className="mt-2.5 px-1 pb-1">
                      <p className="text-xs font-bold text-foreground">▶ {post.views}</p>
                      <p className="mt-0.5 line-clamp-1 text-[11.5px] text-muted-foreground">
                        {post.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Bottom-Middle: Where views came from (Sky blue) */}
          <Reveal delay={0.25} className="h-full lg:col-span-3">
            <article className="flex h-full flex-col justify-between rounded-[2.25rem] border border-[#d2e8f7] bg-[#e6f2fb] p-6 shadow-sm sm:p-7">
              <div>
                <h3 className="text-[15px] font-bold text-foreground">Where views came from</h3>

                {/* Segmented multi-color progress bar */}
                <div className="mt-4 flex h-2 w-full overflow-hidden rounded-full bg-white/70">
                  <div className="h-full bg-[#18181b]" style={{ width: "54%" }} />
                  <div className="h-full bg-pink-400" style={{ width: "28%" }} />
                  <div className="h-full bg-emerald-400" style={{ width: "12%" }} />
                  <div className="h-full bg-sky-400" style={{ width: "6%" }} />
                </div>

                {/* Source items */}
                <div className="mt-4 space-y-1.5">
                  {sources.map((s) => (
                    <div key={s.label} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${s.color}`} />
                        <span className="font-medium text-slate-800">{s.label}</span>
                      </div>
                      <span className="font-semibold text-slate-900">{s.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* White bottom pill note */}
              <div className="mt-5 rounded-2xl border border-black/[0.05] bg-white p-3 shadow-2xs">
                <p className="text-[11.5px] font-bold text-slate-900">TikTok ▲ 9 pts vs October</p>
                <p className="font-serif text-[12.5px] italic text-muted-foreground">
                  so we’re doubling down
                </p>
              </div>
            </article>
          </Reveal>

          {/* Bottom-Right: Filming next week (Mint Green with 3D Heart) */}
          <Reveal delay={0.3} className="relative h-full lg:col-span-3">
            <article className="relative flex h-full flex-col justify-between overflow-visible rounded-[2.25rem] border border-[#d2ebd7] bg-[#e5f4eb] p-6 shadow-sm sm:p-7">
              {/* 3D Heart floating in bottom-right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-2 z-20 select-none text-4xl sm:-bottom-4 sm:-right-3 sm:text-5xl"
              >
                <span className="inline-block transform drop-shadow-md">❤️</span>
              </div>

              <div>
                <h3 className="font-serif text-[19px] italic text-slate-900">Filming next week</h3>

                {/* Checklist pills */}
                <div className="mt-4 space-y-2">
                  {["Glass skin, part 2", "Mascara myths, busted", "Founder Q&A with Priya"].map(
                    (task) => (
                      <div
                        key={task}
                        className="flex items-center gap-2 rounded-xl border border-black/[0.04] bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-2xs"
                      >
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>{task}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  className="rounded-full bg-[#18181b] px-4 py-2 text-xs font-medium text-white shadow-sm transition-transform hover:-translate-y-0.5 active:scale-98"
                >
                  Approve by Friday
                </button>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
