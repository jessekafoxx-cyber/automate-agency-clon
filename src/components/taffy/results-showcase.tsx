import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { IMG } from "@/lib/taffy-content";
import { cn } from "@/lib/utils";
import { CountUp, Reveal, ease } from "./motion";
import { SectionHeading } from "./section-heading";

const platforms = [
  {
    id: "problem",
    label: "Problem",
    handle: "Example script",
    face: IMG.facePriya,
    img: IMG.postPriya,
    platform: "Opens with what’s bothering them",
    caption: "“Still answering the same questions on every sales call?”",
    views: "Problem",
    stats: [
      ["Hook", "Gets attention"],
      ["Point", "One clear idea"],
      ["Proof", "Why you"],
      ["Action", "What’s next"],
    ],
  },
  {
    id: "result",
    label: "Result",
    handle: "Example script",
    face: IMG.faceMaya,
    img: IMG.postMaya,
    platform: "Opens with what they want",
    caption: "“Picture a call where they already know how you work.”",
    views: "Result",
    stats: [
      ["Hook", "Gets attention"],
      ["Point", "One clear idea"],
      ["Proof", "Why you"],
      ["Action", "What’s next"],
    ],
  },
  {
    id: "offer",
    label: "Offer",
    handle: "Example script",
    face: IMG.faceHannah,
    img: IMG.post50,
    platform: "Opens with what you sell",
    caption: "“Here’s exactly what happens when we work together.”",
    views: "Offer",
    stats: [
      ["Hook", "Gets attention"],
      ["Point", "One clear idea"],
      ["Proof", "Why you"],
      ["Action", "What’s next"],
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
          eyebrow="How they sell"
          title={
            <>
              One offer,
              <br />
              <span className="font-serif font-normal italic">more ways to sell it</span>
            </>
          }
          description="Different buyers need to hear different things. Pick one to see how the video could open."
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <Reveal className="flex flex-col items-center gap-8">
            <div
              role="tablist"
              aria-label="Type of hook"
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
                      alt=""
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
                      alt=""
                      width={540}
                      height={960}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium text-foreground">
                      ▶ {current.views} hook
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
                    <CountUp to={1} />
                  </p>
                  <p className="mt-2 text-lg text-background/80">offer, sold from every angle</p>
                </div>
                <p className="max-w-xs text-sm leading-relaxed text-background/70">
                  Some people need to see the problem. Others need to see the result. I write for
                  both.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-[2rem] border border-border bg-card p-7">
                <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-foreground">
                  Leads
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Give people a reason to reach out
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="h-full rounded-[2rem] border border-border bg-card p-7">
                <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-foreground">
                  Calls
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Answer their questions before they book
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
