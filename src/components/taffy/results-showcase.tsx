import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { IMG } from "@/lib/taffy-content";
import { cn } from "@/lib/utils";
import { CountUp, Reveal, ease } from "./motion";
import { SectionHeading } from "./section-heading";

const platforms = [
  {
    id: "reels",
    label: "Reels",
    handle: "@bramblecoffee",
    face: IMG.faceBramble,
    img: IMG.postBramble,
    platform: "Instagram · Bramble Coffee",
    caption: "Our seasonal blend, poured slow ☕ Link in bio",
    views: "1.8M",
    stats: [
      ["248K", "Views"],
      ["3,116", "Likes"],
      ["41K", "Comments"],
      ["12K", "Shares"],
    ],
  },
  {
    id: "foryou",
    label: "For you",
    handle: "@halcyonskin",
    face: IMG.faceHalcyon,
    img: IMG.postMascara,
    platform: "TikTok · Halcyon Skin",
    caption: "The 10-second lash routine everyone asked for 🖤 #mascara",
    views: "4.2M",
    stats: [
      ["1.1M", "Views"],
      ["8,204", "Likes"],
      ["96K", "Comments"],
      ["41K", "Shares"],
    ],
  },
  {
    id: "video",
    label: "Video",
    handle: "@juniperandco",
    face: IMG.faceSam,
    img: IMG.postJuniper,
    platform: "LinkedIn · Juniper & Co",
    caption: "Three things I’d tell my first-year founder self 💼",
    views: "640K",
    stats: [
      ["18K", "Views"],
      ["1,204", "Likes"],
      ["6.2K", "Comments"],
      ["3.4K", "Shares"],
    ],
  },
];

export function ResultsShowcase() {
  const [active, setActive] = useState(0);
  const current = platforms[active] as (typeof platforms)[number];

  return (
    <section id="results" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Results"
          title={
            <>
              Results you can see,
              <br />
              <span className="font-serif font-normal italic">post by post</span>
            </>
          }
          description="Pick a platform. Every case is a real client account, with the numbers to prove it."
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <Reveal className="flex flex-col items-center gap-8">
            <div
              role="tablist"
              aria-label="Platform"
              className="inline-flex rounded-full bg-secondary p-1"
            >
              {platforms.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={cn(
                    "rounded-full px-5 py-2 text-sm font-medium transition-colors",
                    i === active
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="relative w-64 md:w-72">
              <AnimatePresence mode="wait">
                <motion.article
                  key={current.id}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
                  transition={{ duration: 0.5, ease }}
                  className="overflow-hidden rounded-[2.25rem] border border-border bg-card"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <div className="flex items-center gap-3 p-4">
                    <img
                      src={current.face}
                      alt={`${current.handle} profile photo`}
                      width={40}
                      height={40}
                      loading="lazy"
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="text-left">
                      <p className="text-sm font-semibold text-foreground">{current.handle}</p>
                      <p className="text-xs text-muted-foreground">{current.platform}</p>
                    </div>
                  </div>
                  <div className="relative aspect-[9/16]">
                    <img
                      src={current.img}
                      alt={`${current.handle} post`}
                      width={540}
                      height={960}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium text-foreground">
                      ▶ {current.views} views
                    </span>
                  </div>
                  <p className="p-4 text-left text-sm leading-relaxed text-foreground">
                    {current.caption}
                  </p>
                </motion.article>
              </AnimatePresence>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal className="sm:col-span-2">
              <div className="flex flex-col justify-between gap-6 rounded-[2rem] bg-foreground p-7 text-background sm:flex-row sm:items-end md:p-9">
                <div>
                  <p className="font-display text-7xl font-semibold tracking-[-0.04em] md:text-8xl">
                    <CountUp to={41} />
                  </p>
                  <p className="mt-2 text-lg text-background/80">orders from one Reel</p>
                </div>
                <p className="max-w-xs text-sm leading-relaxed text-background/70">
                  Our best month on Instagram for Bramble Coffee, from a single video.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-[2rem] border border-border bg-card p-7">
                <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-foreground">
                  <CountUp to={212} suffix="K" />
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  followers in 6 months · Halcyon Skin
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="h-full rounded-[2rem] border border-border bg-card p-7">
                <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-foreground">
                  <CountUp to={180} prefix="$" suffix="K" />
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  pipeline from DMs · Juniper & Co
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="sm:col-span-2">
              <div className="grid grid-cols-2 gap-4 rounded-[2rem] border border-border bg-card p-6 md:grid-cols-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease }}
                    className="contents"
                  >
                    {current.stats.map(([value, label]) => (
                      <div key={label}>
                        <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground">
                          {value}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                          {label}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
