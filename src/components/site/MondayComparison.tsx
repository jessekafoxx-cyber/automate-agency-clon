import { Scribble } from "./Scribble";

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
        <div className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-white/[0.04] p-8 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.4)] backdrop-blur-md md:p-10">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
              Monday now
            </h3>
            <p className="mt-1 text-sm text-muted-foreground md:text-base">
              You open the laptop and it all lands at once.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2.5 md:gap-3">
            <span className="inline-block -rotate-1 rounded-md bg-[#fde047] px-3.5 py-2 text-xs font-semibold text-zinc-900 shadow-sm transition-transform hover:rotate-0 sm:px-4 sm:py-2.5 sm:text-sm">
              Edit that video from last week
            </span>
            <span className="inline-block rotate-1 rounded-md bg-[#fdba74] px-3.5 py-2 text-xs font-semibold text-zinc-900 shadow-sm transition-transform hover:rotate-0 sm:px-4 sm:py-2.5 sm:text-sm">
              Post something on socials
            </span>
            <span className="inline-block rotate-0 rounded-md bg-[#7dd3fc] px-3.5 py-2 text-xs font-semibold text-zinc-900 shadow-sm transition-transform hover:rotate-1 sm:px-4 sm:py-2.5 sm:text-sm">
              Check the ads
            </span>
            <span className="inline-block -rotate-1 rounded-md bg-[#fdba74] px-3.5 py-2 text-xs font-semibold text-zinc-900 shadow-sm transition-transform hover:rotate-0 sm:px-4 sm:py-2.5 sm:text-sm">
              Send the newsletter
            </span>
            <span className="inline-block rotate-1 rounded-md bg-[#fde047] px-3.5 py-2 text-xs font-semibold text-zinc-900 shadow-sm transition-transform hover:rotate-0 sm:px-4 sm:py-2.5 sm:text-sm">
              Fix the website on mobile
            </span>
            <span className="inline-block -rotate-0.5 rounded-md bg-[#7dd3fc] px-3.5 py-2 text-xs font-semibold text-zinc-900 shadow-sm transition-transform hover:rotate-0 sm:px-4 sm:py-2.5 sm:text-sm">
              Follow up last week&apos;s leads
            </span>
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
              <span>Your video edited, captioned and posted</span>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#10b981]" />
              <span>Ads checked and adjusted</span>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#10b981]" />
              <span>Newsletter written in your voice</span>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#10b981]" />
              <span>Leads followed up</span>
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
