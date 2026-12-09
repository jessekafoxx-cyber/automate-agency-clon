import { Scribble } from "./Scribble";

const OPEN_TASKS = [
  {
    label: "Approve this week's invoices",
    rotate: "-rotate-1",
    tone: "border-[#fde047]/70 bg-[#fde047]/85 text-[#1a1a1a]",
  },
  {
    label: "Review the hiring pipeline",
    rotate: "rotate-1",
    tone: "border-[#fdba74]/70 bg-[#fdba74]/85 text-[#1a1a1a]",
  },
  {
    label: "Set the team's priorities",
    rotate: "rotate-0",
    tone: "border-[#7dd3fc]/70 bg-[#7dd3fc]/85 text-[#1a1a1a]",
  },
  {
    label: "Chase overdue client payments",
    rotate: "-rotate-1",
    tone: "border-[#fdba74]/70 bg-[#fdba74]/85 text-[#1a1a1a]",
  },
  {
    label: "Prep the monthly ops review",
    rotate: "rotate-1",
    tone: "border-[#fde047]/70 bg-[#fde047]/85 text-[#1a1a1a]",
  },
  {
    label: "Confirm contractor schedules",
    rotate: "-rotate-0.5",
    tone: "border-[#7dd3fc]/70 bg-[#7dd3fc]/85 text-[#1a1a1a]",
  },
];

export function MondayComparison() {
  return (
    <div className="w-full">
      <h2 className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-foreground">
        Picture Monday morning with most of the list{" "}
        <span className="relative inline-block whitespace-nowrap font-serif font-normal italic text-sky">
          already done.
          <Scribble />
        </span>
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {/* Left card: Monday now */}
        <div className="flex flex-col justify-between rounded-[28px] border border-white/15 bg-white/[0.08] p-8 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.5)] md:p-10">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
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
                className={`inline-block rounded-md border px-3.5 py-2 text-xs font-semibold shadow-[0_4px_20px_-6px_rgba(0,0,0,0.45)] transition-transform hover:rotate-0 sm:px-4 sm:py-2.5 sm:text-sm ${task.rotate} ${task.tone}`}
              >
                {task.label}
              </span>
            ))}
          </div>
        </div>

        {/* Right card: Monday with AI doing the work */}
        <div className="flex flex-col justify-between rounded-[28px] border border-border bg-background p-8 shadow-sm md:p-10">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
              Monday with AI doing the work
            </h3>
            <p className="mt-1 text-sm text-muted-foreground md:text-base">
              A short briefing is waiting. A few things need your eye.
            </p>
          </div>

          <ul className="mt-8 space-y-4 text-sm font-medium text-foreground sm:text-[15px]">
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#10b981]" />
              <span>Invoices matched and sent for approval</span>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#10b981]" />
              <span>Hiring pipeline updated and candidates scored</span>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#10b981]" />
              <span>Team priorities posted with owners and dates</span>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#10b981]" />
              <span>Overdue payments chased with reminders</span>
            </li>
            <li className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-foreground/60"
              />
              <span>Two things for you to decide</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
