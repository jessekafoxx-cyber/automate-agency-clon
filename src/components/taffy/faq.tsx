import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { IMG } from "@/lib/taffy-content";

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

const faqs = [
  {
    num: "01",
    q: "How much of my time does this take?",
    a: "About one hour a week: a 30-minute shoot plan call and quick approvals in a shared board.",
  },
  {
    num: "02",
    q: "Do you film on site or use creators?",
    a: "Both. We run on-site shoots for brand-led content and tap our vetted creator network for UGC and ads, picking whichever fits the brief.",
  },
  {
    num: "03",
    q: "Which platforms do you work on?",
    a: "TikTok, Instagram, YouTube Shorts and LinkedIn for organic content, plus paid social across TikTok, Meta and YouTube.",
  },
  {
    num: "04",
    q: "How fast will we see results?",
    a: "Most brands have a first post live within nine days. Measurable movement follows within the first 90 days as hooks get tested and winners get scaled.",
  },
  {
    num: "05",
    q: "Can we approve content before it goes live?",
    a: "Yes. Every video goes through a shared approval board before anything is scheduled.",
  },
  {
    num: "06",
    q: "Do you lock us into a long contract?",
    a: "No. After the first 90 days, every plan runs month to month.",
  },
];

const faces = [IMG.faceStrategist, IMG.faceMaya, IMG.facePriya];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 px-4 py-20 sm:px-6 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-16">
        {/* Left Column: Sticky Container */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          {/* Spark Icon */}
          <div className="mb-4 flex items-center">
            <SparkAccent className="text-orange-500" />
          </div>

          {/* Heading */}
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[54px]">
            Questions, <span className="font-serif font-normal italic">answered</span>
          </h2>

          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Everything brands ask before their first shoot. Still curious? Ask a strategist, not a
            sales rep.
          </p>

          {/* Maya & Strategists Card */}
          <div className="mt-8 rounded-[2rem] border border-[#f0e6f0]/90 bg-gradient-to-br from-[#faf4f8] via-[#fbf7fa] to-[#f4f2fa] p-6 sm:p-7 shadow-[0_12px_36px_-12px_rgba(240,225,235,0.6)]">
            <div className="flex items-center justify-between">
              {/* Overlapping Faces */}
              <div className="flex -space-x-2.5">
                {faces.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Strategist portrait"
                    width={44}
                    height={44}
                    loading="lazy"
                    className="h-10 w-10 sm:h-11 sm:w-11 rounded-full border-2 border-white object-cover shadow-2xs"
                  />
                ))}
              </div>

              {/* Chat bubble badge */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white/95 px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs">
                <span className="text-[13px]">💬</span>
                <span>Ask anything</span>
              </div>
            </div>

            <p className="mt-5 font-display text-lg font-semibold tracking-tight text-foreground sm:text-[19px]">
              Talk to Maya, our lead strategist
            </p>

            <div className="mt-1.5 flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20" />
              <span>Usually replies within an hour</span>
            </div>

            <div className="mt-6">
              <Link
                to="/book"
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#18181b] px-6 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#27272a] hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Book a free strategy call
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: FAQs Accordion */}
        <div className="w-full space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;

            if (isOpen) {
              return (
                <div
                  key={item.num}
                  className="rounded-2xl border border-black/[0.04] bg-[#f8f8fa] p-6 transition-all duration-200 sm:p-7 shadow-2xs"
                >
                  <button
                    type="button"
                    aria-expanded="true"
                    onClick={() => setOpen(null)}
                    className="flex w-full items-start justify-between gap-4 text-left"
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      <span className="w-8 shrink-0 font-serif text-xl italic text-amber-800/80 sm:w-10 sm:text-2xl">
                        {item.num}
                      </span>
                      <span className="font-display text-[17px] font-semibold text-foreground sm:text-[19px]">
                        {item.q}
                      </span>
                    </div>

                    {/* Dark minus button */}
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#18181b] text-white shadow-xs transition-transform duration-200 sm:h-8 sm:w-8"
                    >
                      <svg
                        width="12"
                        height="2"
                        viewBox="0 0 12 2"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect width="12" height="2" rx="1" fill="currentColor" />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pl-12 pr-4 text-[14.5px] leading-relaxed text-muted-foreground sm:pl-15 sm:text-[15px]">
                        {item.a}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <div
                key={item.num}
                className="border-b border-black/[0.06] py-5 transition-colors sm:py-6"
              >
                <button
                  type="button"
                  aria-expanded="false"
                  onClick={() => setOpen(i)}
                  className="group flex w-full items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-center gap-4 sm:gap-5">
                    <span className="w-8 shrink-0 font-serif text-xl italic text-neutral-400 sm:w-10 sm:text-2xl">
                      {item.num}
                    </span>
                    <span className="font-display text-[17px] font-medium text-foreground transition-colors group-hover:text-black sm:text-[19px]">
                      {item.q}
                    </span>
                  </div>

                  {/* Soft light plus button */}
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-all duration-200 group-hover:bg-neutral-200 sm:h-8 sm:w-8"
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6 1V11M1 6H11"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
