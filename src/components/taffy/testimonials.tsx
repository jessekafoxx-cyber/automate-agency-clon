import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IMG as SITE_IMG } from "@/lib/site-content";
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

const stories = [
  {
    id: "creators",
    tab: "Coaches and creators",
    stat: "Between",
    statLabel: "launches",
    text: "Keep teaching and answering questions, so people already know you when your next launch opens.",
    name: "Coaches and course creators",
    role: "Talking head · Podcast style",
    img: IMG.postPriya,
    theme: { bg: "bg-[#eaf5ee]", border: "border-[#d5ebd9]" },
  },
  {
    id: "owners",
    tab: "Business owners",
    stat: "Busy,",
    statLabel: "but visible",
    text: "Keep showing up when client work takes over your week. You approve the videos. I handle the rest.",
    name: "Business owners and CEOs",
    role: "Talking head · Green screen",
    img: IMG.postForma,
    theme: { bg: "bg-[#eeeef8]", border: "border-[#dedef6]" },
  },
  {
    id: "brands",
    tab: "Product brands",
    stat: "More ads",
    statLabel: "to test",
    text: "Send your product photos and footage. I’ll turn them into AI UGC and demos with different hooks, so you’re not waiting on a new shoot for every idea.",
    name: "Ecommerce and product brands",
    role: "AI UGC · Hook + demo",
    img: IMG.postMaya,
    theme: { bg: "bg-[#fdf2e8]", border: "border-[#fae1cd]" },
  },
  {
    id: "tech",
    tab: "Apps and AI tools",
    stat: "Show it",
    statLabel: "in action",
    text: "I’ll work your screen recordings into videos that make it easy to see what your app, software or AI tool does.",
    name: "Tech, software and AI companies",
    role: "AI UGC · Green screen · Demo",
    img: IMG.post50,
    theme: { bg: "bg-[#e9f3fa]", border: "border-[#d6eaf7]" },
  },
  {
    id: "deals",
    tab: "Brand deals",
    stat: "Landed",
    statLabel: "a deal?",
    text: "Send me the brief, the product and the brand’s assets. I’ll make the content, and you send it over for approval.",
    name: "Creators and influencers",
    role: "AI UGC · Talking head",
    img: IMG.postMascara,
    theme: { bg: "bg-[#fdf8e4]", border: "border-[#f3e9bd]" },
  },
  {
    id: "jesseka",
    tab: "Who makes them",
    stat: "Hi, I’m",
    statLabel: "Jesseka",
    text: "Since 2019, I’ve worked on ads, launches and operations for other businesses. So I’m thinking about what happens after someone watches, not just how the video looks.",
    name: "Jesseka Foxx",
    role: "Founder, Subtasks",
    img: SITE_IMG.founder,
    theme: { bg: "bg-[#fcf0f3]", border: "border-[#f7dde4]" },
  },
];

const videoIdeas = [
  { format: "Talking head", emoji: "💡", text: "The mistake I see people make first" },
  { format: "Hook + demo", emoji: "🛍️", text: "Same product, three different openings" },
  { format: "Green screen", emoji: "👀", text: "A quick tour of what’s inside" },
  { format: "AI UGC", emoji: "📱", text: "Three things this app does in a minute" },
  { format: "Podcast style", emoji: "🎤", text: "The question everyone asks before they book" },
  { format: "Brand deal", emoji: "🤝", text: "How this fits into my workday" },
];

export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStory = stories[activeIdx] ?? stories[0]!;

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
          Too good to miss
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

            <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-balance text-foreground sm:text-5xl md:text-[56px] lg:text-[62px]">
              Too good at <span className="whitespace-nowrap">what you do</span>
              <br />
              <span className="font-serif font-normal italic">to be this hard to find</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-2">
          {stories.map((story, i) => (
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
              {story.tab}
            </button>
          ))}
        </Reveal>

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
                      alt={activeStory.id === "jesseka" ? "Jesseka Foxx, founder of Subtasks" : ""}
                      width={450}
                      height={600}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Right: Story details */}
                <div className="flex flex-col justify-between md:col-span-7">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/80 px-3.5 py-1 text-xs font-medium text-slate-700">
                      <span>{activeStory.tab}</span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-3">
                      <span className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                        {activeStory.stat}
                      </span>
                      <span className="font-serif text-3xl font-normal italic text-foreground sm:text-4xl lg:text-5xl">
                        {activeStory.statLabel}
                      </span>
                    </div>

                    <p className="mt-6 text-lg leading-relaxed text-slate-800 sm:text-xl md:text-2xl">
                      {activeStory.text}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between border-t border-black/[0.06] pt-6">
                    <div>
                      <p className="font-semibold text-foreground text-[16px]">
                        {activeStory.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{activeStory.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Video idea cards */}
        <p className="mt-16 text-center font-serif text-xl italic text-muted-foreground">
          Videos I could make for you
        </p>
        <div className="mt-6 flex flex-col gap-4">
          {[videoIdeas.slice(0, 3), videoIdeas.slice(3)].map((row, i) => (
            <Marquee key={i} duration={55 + i * 5} reverse={i === 1}>
              {[...row, ...row].map((idea, n) => (
                <div
                  key={`${idea.text}-${n}`}
                  className="flex w-72 shrink-0 flex-col gap-3 rounded-[1.75rem] border border-black/[0.06] bg-white p-5 shadow-xs"
                >
                  <p className="text-sm font-medium leading-relaxed text-foreground">{idea.text}</p>
                  <div className="mt-auto flex items-center gap-2.5 pt-2">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100"
                    >
                      {idea.emoji}
                    </span>
                    <p className="text-xs font-semibold text-muted-foreground">{idea.format}</p>
                  </div>
                </div>
              ))}
            </Marquee>
          ))}
        </div>
      </div>
    </section>
  );
}
