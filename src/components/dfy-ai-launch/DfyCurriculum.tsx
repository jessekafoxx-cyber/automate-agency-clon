import { useState } from "react";
import { Award, Check, ChevronDown, Clock, Infinity as InfinityIcon } from "lucide-react";
import { Reveal } from "@/components/dfy-ai-launch/Reveal";
import { MarqueeRow } from "@/components/dfy-ai-launch/MarqueeRow";
import { CURRICULUM, PARTNERS } from "@/lib/dfy-ai-launch-content";

const OVERVIEW = [
  "Instant access to the full 6-week curriculum",
  "All future updates and bonus content included",
  "Weekly live workshops",
  "1 on 1 Mentorship",
];

export function DfyCurriculum() {
  const [openWeek, setOpenWeek] = useState<number>(0);

  return (
    <section id="curriculum" className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="m-eyebrow mb-4">Curriculum overview</p>
          <h2 className="m-h2">
            Unlock the secret sauce behind <span className="m-accent-text">world-class</span>{" "}
            products.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="grid gap-3">
            {CURRICULUM.map((c, i) => {
              const open = openWeek === i;
              return (
                <Reveal key={c.week} delay={i * 0.05}>
                  <div
                    className={`overflow-hidden rounded-2xl border border-[var(--m-border)] transition-colors ${open ? "bg-white shadow-[0_20px_40px_-30px_rgba(0,0,0,0.3)]" : "bg-[var(--m-card)]"}`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenWeek(open ? -1 : i)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#ff6a00]">
                          {c.week}
                        </p>
                        <p className="mt-1 text-lg font-semibold">{c.title}</p>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                    {open && (
                      <ul className="space-y-3 px-6 pb-6">
                        {c.lessons.map((l, li) => (
                          <li
                            key={li}
                            className="flex items-start gap-3 text-[15px] text-[#0b0b0b]/75"
                          >
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--m-border)] bg-[var(--m-card)] text-xs text-[#ff6a00]">
                              {String(li + 1).padStart(2, "0")}
                            </span>
                            <span className="leading-relaxed">{l}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <div className="m-white-card flex h-full flex-col p-8">
              <p className="text-xl font-bold">Join Mindly Today</p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <span className="m-pill justify-center">
                  <Check className="h-3.5 w-3.5 text-[#ff6a00]" />
                  Beginner friendly
                </span>
                <span className="m-pill justify-center">
                  <Clock className="h-3.5 w-3.5 text-[#ff6a00]" />
                  21 hours
                </span>
                <span className="m-pill justify-center">
                  <Award className="h-3.5 w-3.5 text-[#ff6a00]" />
                  Completion certificate
                </span>
                <span className="m-pill justify-center">
                  <InfinityIcon className="h-3.5 w-3.5 text-[#ff6a00]" />
                  Full lifetime access
                </span>
              </div>
              <p className="m-eyebrow mt-8">A quick overview of the course</p>
              <ul className="mt-4 space-y-3 text-[15px] text-[#0b0b0b]/80">
                {OVERVIEW.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#ff6a00]" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#pricing" className="m-btn mt-8 w-full">
                Enroll now for $499
              </a>
              <p className="mt-3 text-center text-sm text-[#0b0b0b]/50">
                30 day money back guarantee
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16">
          <p className="m-eyebrow mb-6 text-center">Curriculum partners</p>
          <MarqueeRow items={PARTNERS} />
        </div>
      </div>
    </section>
  );
}
