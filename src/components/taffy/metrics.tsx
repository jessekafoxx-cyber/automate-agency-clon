import { IMG } from "@/lib/taffy-content";
import { CountUp, Reveal } from "./motion";

const avatars = [IMG.faceJordan, IMG.faceSam, IMG.facePriya, IMG.faceMaya];

export function MetricsSection() {
  return (
    <section className="px-4 py-16 sm:px-6 md:px-8 md:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-black/[0.06] bg-gradient-to-b from-white/90 via-white/80 to-white/95 p-8 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.05)] sm:p-12 md:rounded-[3rem] md:p-16 lg:px-14 lg:py-20">
        {/* Soft pastel ambient haze matching the reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {/* Mint glow on the left */}
          <div className="absolute -left-20 top-1/4 h-[420px] w-[420px] rounded-full bg-emerald-100/50 blur-[90px]" />
          {/* Soft lilac/peach in center-top */}
          <div className="absolute left-1/3 -top-24 h-[350px] w-[450px] rounded-full bg-rose-100/35 blur-[100px]" />
          {/* Soft sky blue on the right */}
          <div className="absolute -right-20 top-1/3 h-[450px] w-[450px] rounded-full bg-sky-100/60 blur-[95px]" />
        </div>

        {/* Header */}
        <Reveal className="relative z-10 flex flex-col items-center text-center">
          <div className="relative inline-block">
            {/* Spark / tick accent on top-left of headline */}
            <span
              aria-hidden="true"
              className="absolute -left-5 -top-5 flex items-center justify-center sm:-left-6 sm:-top-6"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f97316"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="rotate-[-10deg]"
              >
                <path d="M5 16L8 8" />
                <path d="M14 17L13 7" />
              </svg>
            </span>

            <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-5xl md:text-[56px] lg:text-[62px]">
              Growth you can measure,
              <br />
              <span className="font-serif font-normal italic">not just likes</span>
            </h2>
          </div>

          <p className="mt-4 max-w-lg text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
            Every number comes from a real client account and lands in your report each month.
          </p>
        </Reveal>

        {/* 4 Metrics Grid with vertical hairline dividers */}
        <div className="relative z-10 mt-14 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-black/[0.08]">
          {/* Stat 1: 2.4B organic views */}
          <Reveal delay={0.05} className="flex flex-col items-center px-4 text-center">
            {/* Social icons pill */}
            <div className="flex h-8 items-center gap-2.5 rounded-full border border-black/5 bg-[#e2e8f0]/70 px-3.5 text-[#475569] shadow-xs">
              {/* TikTok */}
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-label="TikTok"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .59.04.87.11V9.35a6.33 6.33 0 0 0-.87-.06A6.34 6.34 0 0 0 3 15.63a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.05a8.16 8.16 0 0 0 4.92 1.63V7.23a4.85 4.85 0 0 1-1-.54z" />
              </svg>
              {/* Instagram */}
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-label="Instagram"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              {/* YouTube */}
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-label="YouTube"
              >
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="white" />
              </svg>
              {/* LinkedIn */}
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-label="LinkedIn"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3z" />
              </svg>
            </div>

            {/* Stat number */}
            <div className="mt-5 flex items-baseline">
              <span className="font-display text-[54px] font-semibold leading-none tracking-[-0.035em] text-foreground sm:text-[62px] lg:text-[70px]">
                <CountUp to={2.4} decimals={1} />
              </span>
              <span className="font-serif text-[54px] font-normal italic leading-none text-foreground sm:text-[62px] lg:text-[70px]">
                B
              </span>
            </div>

            <p className="mt-3 text-[17px] font-semibold tracking-tight text-foreground">
              organic views
            </p>
            <p className="mt-1 text-sm text-muted-foreground">across client accounts in 2025</p>
          </Reveal>

          {/* Stat 2: 38M followers gained */}
          <Reveal delay={0.1} className="flex flex-col items-center px-4 text-center">
            {/* Avatar stack pill */}
            <div className="flex h-8 items-center gap-1 rounded-full bg-[#141416] p-1 pl-1 pr-3 text-white shadow-sm">
              <div className="flex items-center -space-x-1.5">
                {avatars.map((face, idx) => (
                  <img
                    key={idx}
                    src={face}
                    alt="Client avatar"
                    className="h-5 w-5 rounded-full border border-[#141416] object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
              <span className="pl-1 text-[11px] font-bold tracking-tight text-white">+120</span>
            </div>

            {/* Stat number */}
            <div className="mt-5 flex items-baseline">
              <span className="font-display text-[54px] font-semibold leading-none tracking-[-0.035em] text-foreground sm:text-[62px] lg:text-[70px]">
                <CountUp to={38} decimals={0} />
              </span>
              <span className="font-serif text-[54px] font-normal italic leading-none text-foreground sm:text-[62px] lg:text-[70px]">
                M
              </span>
            </div>

            <p className="mt-3 text-[17px] font-semibold tracking-tight text-foreground">
              followers gained
            </p>
            <p className="mt-1 text-sm text-muted-foreground">for brands since 2021</p>
          </Reveal>

          {/* Stat 3: 4.1× average ROAS */}
          <Reveal delay={0.15} className="flex flex-col items-center px-4 text-center">
            {/* Meta + TikTok pill */}
            <div className="flex h-8 items-center gap-1.5 rounded-full bg-[#141416] px-3.5 text-white shadow-sm">
              <span className="text-[10px] leading-none text-white">▲</span>
              <span className="text-[12px] font-semibold tracking-tight text-white">
                Meta + TikTok
              </span>
            </div>

            {/* Stat number */}
            <div className="mt-5 flex items-baseline">
              <span className="font-display text-[54px] font-semibold leading-none tracking-[-0.035em] text-foreground sm:text-[62px] lg:text-[70px]">
                <CountUp to={4.1} decimals={1} />
              </span>
              <span className="text-[44px] font-light leading-none text-foreground sm:text-[50px] lg:text-[58px]">
                ×
              </span>
            </div>

            <p className="mt-3 text-[17px] font-semibold tracking-tight text-foreground">
              average ROAS
            </p>
            <p className="mt-1 max-w-[180px] text-sm text-muted-foreground">
              on paid social, TikTok and Meta
            </p>
          </Reveal>

          {/* Stat 4: 9 days to first post live */}
          <Reveal delay={0.2} className="flex flex-col items-center px-4 text-center">
            {/* Live status pill */}
            <div className="flex h-8 items-center gap-2 rounded-full border border-[#bae6fd]/50 bg-[#dcecf7] px-3.5 text-slate-800 shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[12px] font-medium tracking-tight text-slate-800">
                Day 9 · live
              </span>
            </div>

            {/* Stat number */}
            <div className="mt-5 flex items-baseline">
              <span className="font-display text-[54px] font-semibold leading-none tracking-[-0.035em] text-foreground sm:text-[62px] lg:text-[70px]">
                <CountUp to={9} decimals={0} />
              </span>
              <span className="font-serif text-[44px] font-normal italic leading-none text-foreground sm:text-[52px] lg:text-[60px] ml-1.5">
                days
              </span>
            </div>

            <p className="mt-3 text-[17px] font-semibold tracking-tight text-foreground">
              to first post live
            </p>
            <p className="mt-1 max-w-[180px] text-sm text-muted-foreground">
              from kickoff call to your first Reel
            </p>
          </Reveal>
        </div>

        {/* Faded Watermark "Growth" in serif font across the bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 left-1/2 z-0 -translate-x-1/2 select-none overflow-hidden whitespace-nowrap text-center sm:-bottom-8 md:-bottom-12"
        >
          <span className="font-serif text-[110px] font-normal leading-none tracking-normal text-black/[0.045] sm:text-[170px] md:text-[230px] lg:text-[290px] xl:text-[340px]">
            Growth
          </span>
        </div>

        {/* Bottom CTA Row with button, curved arrow & note */}
        <Reveal
          delay={0.25}
          className="relative z-10 mt-14 flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:mt-20"
        >
          <a
            href="#results"
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#18181b] px-7 text-[15px] font-medium text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272a] active:scale-[0.98]"
          >
            See our results
          </a>

          <div className="flex items-center gap-2.5 text-foreground/85">
            {/* Elegant curved arrow pointing to the note */}
            <svg
              className="h-6 w-9 text-foreground/70 shrink-0"
              viewBox="0 0 46 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M 2 15 C 8 4, 25 3, 39 13" />
              <path d="M 32 14 L 40 13 L 37 6" />
            </svg>
            <span className="font-serif text-[17px] font-normal italic tracking-tight sm:text-[19px]">
              reported monthly, never rounded up
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
