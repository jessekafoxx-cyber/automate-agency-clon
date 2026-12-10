import { motion } from "framer-motion";
import { IMG } from "@/lib/taffy-content";
import { Float, Reveal } from "./motion";
import { SectionHeading } from "./section-heading";

function SparkIcon({ className = "h-4 w-4 text-orange-500" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="10" y1="2" x2="10" y2="6.5" />
      <line x1="4" y1="4.5" x2="7.5" y2="8" />
      <line x1="16" y1="4.5" x2="12.5" y2="8" />
    </svg>
  );
}

const hooks = [
  {
    avatar: IMG.facePriya,
    text: "“I tried 5 serums so you don’t have to”",
    ctr: "4.8%",
    tag: "winner",
    winner: true,
    progress: 82,
  },
  {
    avatar: IMG.faceMaya,
    text: "“Stop scrolling if your skin feels tight”",
    ctr: "3.1%",
    tag: "CTR",
    winner: false,
    progress: 52,
  },
  {
    avatar: IMG.faceHannah,
    text: "“POV: your morning routine, but faster”",
    ctr: "2.2%",
    tag: "CTR",
    winner: false,
    progress: 35,
  },
];

const queue = [
  { time: "9:00", label: "Reel · glass skin, part 2", status: "live" },
  { time: "12:30", label: "Story · poll", status: "live" },
  { time: "18:00", label: "Carousel · 5 hooks", status: "scheduled" },
];

const creatorFaces = [IMG.faceBramble, IMG.faceHannah, IMG.faceSam];

export function ServicesBento() {
  return (
    <section id="services" className="scroll-mt-24 px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Everything your feed needs,
              <br />
              <span className="font-serif font-normal italic">under one roof</span>
            </>
          }
          description="Strategy, filming, editing, creators and ads from one team that answers for the numbers."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* Card 1: Short-form content (Top-left, warm cream/peach) */}
          <Reveal className="h-full lg:col-span-7">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2.25rem] border border-[#F0E6DB] bg-gradient-to-b from-[#FBF6F1] via-[#FAF5F0] to-[#F7EFE7] p-6 shadow-[0_12px_40px_-15px_rgba(235,210,190,0.4)] transition-all duration-500 hover:border-[#E8DACB] sm:p-8">
              {/* Phone Mockups visual stage */}
              <div className="relative flex h-[280px] w-full items-end justify-center overflow-hidden sm:h-[300px]">
                {/* Left Phone: Girl filming */}
                <Float
                  rotate={-8}
                  amplitude={4}
                  duration={5}
                  delay={0}
                  className="absolute bottom-2 left-6 z-10 w-28 sm:left-12 sm:w-36 md:left-14"
                >
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[1.25rem] border-2 border-white/90 bg-white shadow-[0_18px_38px_-12px_rgba(0,0,0,0.18)]">
                    <img
                      src={IMG.shortA}
                      alt="Short-form filming"
                      width={300}
                      height={533}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                      <span>▶</span>
                      <span>1.2M</span>
                    </div>
                  </div>
                </Float>

                {/* Middle Phone: Yoga / stretch upright */}
                <Float
                  rotate={0}
                  amplitude={5}
                  duration={6}
                  delay={0.2}
                  className="absolute bottom-4 z-20 w-32 sm:w-40"
                >
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[1.25rem] border-2 border-white/95 bg-white shadow-[0_22px_45px_-12px_rgba(0,0,0,0.22)]">
                    <img
                      src={IMG.reelHalcyon}
                      alt="Halcyon reel"
                      width={320}
                      height={568}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      <span>Live</span>
                    </div>
                  </div>
                </Float>

                {/* Right Phone: Food flatlay */}
                <Float
                  rotate={7}
                  amplitude={4}
                  duration={5.5}
                  delay={0.4}
                  className="absolute bottom-2 right-6 z-10 w-28 sm:right-12 sm:w-36 md:right-14"
                >
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[1.25rem] border-2 border-white/90 bg-white shadow-[0_18px_38px_-12px_rgba(0,0,0,0.18)]">
                    <img
                      src={IMG.shortB}
                      alt="Recipe creation"
                      width={300}
                      height={533}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                      <span>▶</span>
                      <span>640K</span>
                    </div>
                  </div>
                </Float>

                {/* Floating pill: 12-40 videos / month */}
                <div className="absolute bottom-2 right-2 z-30 sm:bottom-4 sm:right-4">
                  <div className="inline-flex items-center rounded-full border border-black/[0.08] bg-white/90 px-3.5 py-1.5 text-xs font-semibold tracking-tight text-foreground shadow-[0_6px_20px_-4px_rgba(0,0,0,0.1)] backdrop-blur-md">
                    12–40 videos / month
                  </div>
                </div>
              </div>

              {/* Text content */}
              <div className="mt-6">
                <SparkIcon className="mb-2 h-4 w-4 text-orange-500" />
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[26px]">
                  Short-form content
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  Scripts, filming and editing: 12 to 40 videos a month, built to stop the scroll.
                </p>

                {/* Category Pills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Scripts", "Filming", "Editing"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/[0.06] bg-white/90 px-3.5 py-1 text-xs font-medium text-foreground/85 shadow-xs transition-colors hover:border-black/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          {/* Card 2: Creator & UGC ads (Top-right, cool mint/sage) */}
          <Reveal delay={0.1} className="h-full lg:col-span-5">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2.25rem] border border-[#DFECE2] bg-gradient-to-b from-[#F3F9F5] via-[#EEF6F1] to-[#E8F3EC] p-6 shadow-[0_12px_40px_-15px_rgba(200,230,210,0.4)] transition-all duration-500 hover:border-[#D0E2D4] sm:p-8">
              {/* Hook test card visual */}
              <div className="relative flex h-[280px] w-full flex-col justify-center sm:h-[300px]">
                {/* White floating card */}
                <div className="relative mx-auto w-full max-w-sm rounded-2xl border border-black/[0.05] bg-white p-4 shadow-[0_16px_36px_-12px_rgba(0,0,0,0.08)]">
                  {/* Card header */}
                  <div className="flex items-center justify-between pb-3">
                    <span className="text-[13px] font-semibold tracking-tight text-foreground">
                      Hook test · 3 variants
                    </span>
                    <span className="font-serif text-[13px] italic text-muted-foreground">
                      week 2
                    </span>
                  </div>

                  {/* 3 Variants */}
                  <div className="space-y-3">
                    {hooks.map((h, i) => (
                      <div key={i} className="flex items-center gap-2.5">
                        <img
                          src={h.avatar}
                          alt="Creator"
                          width={36}
                          height={36}
                          className="h-9 w-9 shrink-0 rounded-xl object-cover ring-1 ring-black/5"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11.5px] font-medium text-foreground">
                            {h.text}
                          </p>
                          {/* Progress bar */}
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <motion.div
                              className={`h-full rounded-full ${h.winner ? "bg-[#22c55e]" : "bg-slate-300"}`}
                              initial={{ width: 0 }}
                              whileInView={{ width: `${h.progress}%` }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.9,
                                delay: 0.2 + i * 0.15,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            />
                          </div>
                        </div>
                        {/* Right stats */}
                        <div className="shrink-0 text-right">
                          <p className="text-[13px] font-bold leading-none text-foreground">
                            {h.ctr}
                          </p>
                          <p
                            className={`mt-1 text-[10px] font-semibold leading-none ${
                              h.winner ? "text-emerald-600" : "text-muted-foreground"
                            }`}
                          >
                            {h.tag}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Overlapping badge on bottom-right: 40+ vetted creators */}
                <div className="absolute -bottom-1 right-1 z-20 sm:bottom-1 sm:right-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/95 px-3 py-1 shadow-[0_8px_20px_-4px_rgba(0,0,0,0.12)] backdrop-blur-md">
                    <div className="flex -space-x-1.5">
                      {creatorFaces.map((face, idx) => (
                        <img
                          key={idx}
                          src={face}
                          alt="Vetted creator"
                          width={20}
                          height={20}
                          className="h-5 w-5 rounded-full border border-white object-cover"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold tracking-tight text-foreground">
                      40+ vetted creators
                    </span>
                  </div>
                </div>
              </div>

              {/* Text content */}
              <div className="mt-6">
                <SparkIcon className="mb-2 h-4 w-4 text-orange-500" />
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[26px]">
                  Creator & UGC ads
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  Vetted creators, usage rights and hook testing on every ad before a cent goes
                  behind it.
                </p>

                {/* Category Pills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Usage rights", "Hook tests", "Spark Ads"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/[0.06] bg-white/90 px-3.5 py-1 text-xs font-medium text-foreground/85 shadow-xs transition-colors hover:border-black/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          {/* Bottom Card 1: Social media management (Lavender / slate tint) */}
          <Reveal delay={0.15} className="h-full md:col-span-1 lg:col-span-4">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2.25rem] border border-[#E9E9F3] bg-gradient-to-b from-[#F7F7FC] via-[#F4F4FA] to-[#EDEDF7] p-6 shadow-[0_12px_40px_-15px_rgba(215,215,240,0.4)] transition-all duration-500 hover:border-[#DCDCEB] sm:p-7">
              {/* Visual Card */}
              <div className="relative flex h-[180px] w-full flex-col justify-center">
                <div className="rounded-2xl border border-black/[0.04] bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between pb-3">
                    <span className="text-[13px] font-semibold tracking-tight text-foreground">
                      Today’s queue
                    </span>
                    <span className="text-[12px] text-muted-foreground">3 posts</span>
                  </div>
                  <div className="space-y-2">
                    {queue.map((q) => (
                      <div
                        key={q.time}
                        className="flex items-center justify-between rounded-xl bg-slate-50/70 px-3 py-2 transition-colors hover:bg-slate-100/70"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-10 text-[11px] font-medium text-muted-foreground">
                            {q.time}
                          </span>
                          <span className="text-[12px] font-medium text-foreground">{q.label}</span>
                        </div>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            q.status === "live"
                              ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                              : "bg-slate-300"
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="mt-6">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
                  Social media management
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Posting, captions and community replies, every day.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Bottom Card 2: Paid social (Ice / sky blue tint) */}
          <Reveal delay={0.2} className="h-full md:col-span-1 lg:col-span-4">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2.25rem] border border-[#DEEAF4] bg-gradient-to-b from-[#F2F7FC] via-[#EFF5FA] to-[#E6F0F8] p-6 shadow-[0_12px_40px_-15px_rgba(200,225,245,0.4)] transition-all duration-500 hover:border-[#CDDFEE] sm:p-7">
              {/* Visual Card with curved rising line */}
              <div className="relative flex h-[180px] w-full flex-col justify-center">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.04] bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium text-muted-foreground">
                      ROAS, last 30 days
                    </span>
                    <span className="flex items-center gap-1 text-[14px] font-bold tracking-tight text-emerald-600">
                      4.1× <span className="text-[10px]">▲</span>
                    </span>
                  </div>

                  {/* Smooth curved chart with glowing orange end point */}
                  <div className="relative h-24 w-full">
                    <svg
                      viewBox="0 0 280 80"
                      fill="none"
                      className="h-full w-full overflow-visible"
                      preserveAspectRatio="none"
                    >
                      {/* Gradient fill underneath */}
                      <defs>
                        <linearGradient id="roasGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {/* Area */}
                      <path
                        d="M 5 70 Q 55 68 85 58 T 155 46 T 215 32 T 265 10 L 265 80 L 5 80 Z"
                        fill="url(#roasGradient)"
                      />

                      {/* Line */}
                      <motion.path
                        d="M 5 70 Q 55 68 85 58 T 155 46 T 215 32 T 265 10"
                        stroke="#1e293b"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                      />

                      {/* Pulse point at top right (265, 10) */}
                      <circle cx="265" cy="10" r="10" fill="#f97316" fillOpacity="0.2" />
                      <circle
                        cx="265"
                        cy="10"
                        r="5"
                        fill="#f97316"
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="mt-6">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
                  Paid social
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  TikTok, Meta and YouTube ads, Spark Ads included.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Bottom Card 3: Strategy & analytics (Soft sage / olive cream) */}
          <Reveal delay={0.25} className="h-full md:col-span-2 lg:col-span-4">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2.25rem] border border-[#E1EBE0] bg-gradient-to-b from-[#F5F8F2] via-[#F2F7F0] to-[#E9F2E7] p-6 shadow-[0_12px_40px_-15px_rgba(205,230,205,0.4)] transition-all duration-500 hover:border-[#D1E2CF] sm:p-7">
              {/* Visual Card with Donut Score and 3 quick wins */}
              <div className="relative flex h-[180px] w-full flex-col justify-center">
                <div className="flex h-full items-center justify-between gap-3 rounded-2xl border border-black/[0.04] bg-white p-4 shadow-sm">
                  {/* Left: Donut Chart */}
                  <div className="relative flex shrink-0 items-center justify-center">
                    <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                      {/* Background track */}
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        className="stroke-slate-200"
                        strokeWidth="6"
                        fill="transparent"
                      />
                      {/* 72% progress track */}
                      <motion.circle
                        cx="40"
                        cy="40"
                        r="32"
                        className="stroke-neutral-900"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                        fill="transparent"
                        strokeDasharray={201}
                        initial={{ strokeDashoffset: 201 }}
                        whileInView={{ strokeDashoffset: 201 * (1 - 0.72) }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-display text-[22px] font-bold leading-none tracking-tight text-foreground">
                        72
                      </span>
                      <span className="mt-0.5 text-[8.5px] font-medium leading-none text-muted-foreground">
                        profile score
                      </span>
                    </div>
                  </div>

                  {/* Right: Quick wins */}
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-[13px] italic text-foreground/90">
                      3 quick wins inside
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {["Hook in the first 2s", "Post from 6 to 8pm", "Pin your best reel"].map(
                        (win) => (
                          <li
                            key={win}
                            className="flex items-center gap-1.5 text-[11.5px] font-medium text-foreground/85"
                          >
                            <span className="text-[12px] font-bold text-emerald-600">✓</span>
                            <span className="truncate">{win}</span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="mt-6">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
                  Strategy & analytics
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Audits, content pillars and a monthly report you’ll read.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
