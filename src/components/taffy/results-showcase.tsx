import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { IMG } from "@/lib/taffy-content";
import { cn } from "@/lib/utils";
import { Reveal, ease } from "./motion";
import { SectionHeading } from "./section-heading";

const formats = [
  {
    id: "talking-head",
    label: "Talking head",
    face: IMG.facePriya,
    img: IMG.postPriya,
    best: "One idea, straight to camera",
    caption: "“Here’s what I’d fix first if you’re starting over.”",
    details: [
      ["Best for", "Teaching"],
      ["Use it in", "Your feed"],
      ["You send", "Your topic"],
      ["You get", "Edited video"],
    ],
  },
  {
    id: "podcast",
    label: "Podcast style",
    face: IMG.faceJordan,
    img: IMG.postForma,
    best: "A question, answered like a conversation",
    caption: "“People ask me this before they book, so let’s talk about it.”",
    details: [
      ["Best for", "Building trust"],
      ["Use it in", "Feed and ads"],
      ["You send", "Buyer questions"],
      ["You get", "Short clip"],
    ],
  },
  {
    id: "green-screen",
    label: "Green screen",
    face: IMG.faceHannah,
    img: IMG.post50,
    best: "Your presenter in front of a page or product",
    caption: "“Let me show you what’s inside.”",
    details: [
      ["Best for", "Walkthroughs"],
      ["Use it in", "Feed and ads"],
      ["You send", "Your page or link"],
      ["You get", "Guided tour"],
    ],
  },
  {
    id: "hook-demo",
    label: "Hook + demo",
    face: IMG.faceMaya,
    img: IMG.postMaya,
    best: "Opens with a problem, then shows the product",
    caption: "“Still doing this by hand? Watch this.”",
    details: [
      ["Best for", "Testing hooks"],
      ["Use it in", "Paid ads"],
      ["You send", "Product footage"],
      ["You get", "Ad versions"],
    ],
  },
  {
    id: "ai-ugc",
    label: "AI UGC",
    face: IMG.faceSam,
    img: IMG.postMascara,
    best: "Creator-style content for a product or app",
    caption: "“Three things this app does in under a minute.”",
    details: [
      ["Best for", "Products and apps"],
      ["Use it in", "Ads, brand deals"],
      ["You send", "Photos and assets"],
      ["You get", "Creator-style video"],
    ],
  },
];

export function ResultsShowcase() {
  const [active, setActive] = useState(0);
  const current = formats[active] as (typeof formats)[number];

  return (
    <section id="results" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Video formats"
          title={
            <>
              Pick a format.
              <br />
              <span className="font-serif font-normal italic">I’ll make it yours.</span>
            </>
          }
          description="Use one for your feed, your ads or a brand deal. Or mix a few together."
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <Reveal className="flex flex-col items-center gap-8">
            <div
              role="tablist"
              aria-label="Video format"
              className="flex max-w-md flex-wrap justify-center gap-1 rounded-[1.75rem] bg-secondary p-1.5"
            >
              {formats.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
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
                      <p className="text-sm font-semibold text-foreground">{current.label}</p>
                      <p className="text-xs text-muted-foreground">{current.best}</p>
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
                      ▶ Example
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
                    Ads
                  </p>
                  <p className="mt-2 text-lg text-background/80">with fresh hooks to test</p>
                </div>
                <p className="max-w-xs text-sm leading-relaxed text-background/70">
                  I can write several openings for the same video, so you can find out what works
                  before you spend more on it.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-[2rem] border border-border bg-card p-7">
                <p className="font-display text-4xl font-semibold tracking-[-0.04em] text-foreground">
                  Brand deals
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Send the brief, the product and the brand’s assets. I’ll make the content.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="h-full rounded-[2rem] border border-border bg-card p-7">
                <p className="font-display text-4xl font-semibold tracking-[-0.04em] text-foreground">
                  Tech and AI
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  AI UGC for apps, software and AI tools, with your screen recordings worked in.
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
                    {current.details.map(([label, value]) => (
                      <div key={label}>
                        <p className="font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-foreground">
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
