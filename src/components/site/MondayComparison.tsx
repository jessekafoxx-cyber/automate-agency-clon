import { Reveal } from "./Reveal";
import { Scribble } from "./Scribble";

// Rainbow pastel glassmorphism gradient task chips matching Taffy's palette
const OPEN_TASKS = [
  {
    label: "Approve this week's invoices",
    rotate: "-rotate-1",
    gradient:
      "bg-gradient-to-r from-[oklch(0.96_0.06_55_/_0.85)] via-[oklch(0.95_0.06_75_/_0.8)] to-[oklch(0.95_0.06_95_/_0.85)]",
    dot: "bg-amber-500",
  },
  {
    label: "Review the hiring pipeline",
    rotate: "rotate-1",
    gradient:
      "bg-gradient-to-r from-[oklch(0.94_0.05_340_/_0.85)] via-[oklch(0.93_0.06_300_/_0.8)] to-[oklch(0.94_0.05_280_/_0.85)]",
    dot: "bg-purple-500",
  },
  {
    label: "Set the team's priorities",
    rotate: "rotate-0",
    gradient:
      "bg-gradient-to-r from-[oklch(0.94_0.06_165_/_0.85)] via-[oklch(0.94_0.06_190_/_0.8)] to-[oklch(0.94_0.05_220_/_0.85)]",
    dot: "bg-emerald-500",
  },
  {
    label: "Chase overdue client payments",
    rotate: "-rotate-1",
    gradient:
      "bg-gradient-to-r from-[oklch(0.95_0.06_30_/_0.85)] via-[oklch(0.94_0.06_50_/_0.8)] to-[oklch(0.95_0.06_65_/_0.85)]",
    dot: "bg-rose-500",
  },
  {
    label: "Prep the monthly ops review",
    rotate: "rotate-1",
    gradient:
      "bg-gradient-to-r from-[oklch(0.94_0.06_220_/_0.85)] via-[oklch(0.93_0.06_260_/_0.8)] to-[oklch(0.94_0.05_300_/_0.85)]",
    dot: "bg-sky-500",
  },
  {
    label: "Confirm contractor schedules",
    rotate: "-rotate-0.5",
    gradient:
      "bg-gradient-to-r from-[oklch(0.95_0.06_145_/_0.85)] via-[oklch(0.95_0.06_170_/_0.8)] to-[oklch(0.94_0.06_195_/_0.85)]",
    dot: "bg-teal-500",
  },
];

export function MondayComparison() {
  return (
    <div className="w-full">
      <Reveal>
        <h2 className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-foreground">
          Picture Monday morning with most of the list{" "}
          <span className="relative inline-block whitespace-nowrap font-serif font-normal italic text-sky">
            already done.
            <Scribble />
          </span>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {/* Left card: Monday now */}
        <Reveal
          delay={120}
          className="relative isolate overflow-hidden flex flex-col justify-between rounded-[28px] border border-white/70 bg-white/60 p-8 shadow-[0_12px_36px_-12px_oklch(0.16_0.005_260_/_0.1)] backdrop-blur-xl md:p-10"
        >
          {/* subtle rainbow glow underneath the glass */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-10 -z-10 h-48 w-48 rounded-full bg-peach opacity-60 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 right-0 -z-10 h-48 w-48 rounded-full bg-mint opacity-50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/3 top-1/2 -z-10 h-40 w-40 rounded-full bg-lilac opacity-40 blur-3xl"
          />

          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/5 bg-white/80 px-3 py-1 text-xs font-semibold text-muted-foreground shadow-xs">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              Without AI
            </span>
            <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground md:text-2xl">
              Monday now
            </h3>
            <p className="mt-1 text-sm text-muted-foreground md:text-base">
              You open the laptop and it all lands at once.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2.5 md:gap-3">
            {OPEN_TASKS.map((task) => (
              <span
                key={task.label}
                className={`glass-chip inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-tight text-foreground/90 sm:px-4.5 sm:py-2.5 sm:text-[13px] ${task.rotate} ${task.gradient}`}
              >
                <span className={`h-2 w-2 shrink-0 rounded-full ${task.dot}`} />
                {task.label}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Right card: Monday with AI doing the work */}
        <Reveal
          delay={220}
          className="flex flex-col justify-between rounded-[28px] bg-ink p-8 text-primary-foreground md:p-10"
        >
          <div>
            <h3 className="text-xl font-bold tracking-tight md:text-2xl">
              Monday with AI doing the work
            </h3>
            <p className="mt-1 text-sm text-primary-foreground/70 md:text-base">
              A short briefing is waiting. A few things need your eye.
            </p>
          </div>

          <ul className="mt-8 space-y-4 text-sm font-medium sm:text-[15px]">
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full bg-success" />
              <span>Invoices matched and sent for approval</span>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full bg-success" />
              <span>Hiring pipeline updated and candidates scored</span>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full bg-success" />
              <span>Team priorities posted with owners and dates</span>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full bg-success" />
              <span>Overdue payments chased with reminders</span>
            </li>
            <li className="flex items-center gap-3 font-semibold">
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-primary-foreground/60"
              />
              <span>Two things for you to decide</span>
            </li>
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
