interface CaseItem {
  tag: string;
  badge?: string;
  title: string;
  body: string;
  metrics: { label: string; value: string };
  pills: string[];
  tone: "peach" | "mint" | "lilac" | "sky";
  illustration: "hooks" | "chart" | "phone-queue" | "score";
  imageUrl?: string;
}

const CASE_ECOMMERCE: CaseItem = {
  tag: "Creative operations",
  badge: "$2.9M value",
  title: "Ecommerce advertising & creative pipeline",
  body: "AI-driven copywriting, creative operations, and account management for campaigns that scaled ad spend into multi-million return.",
  metrics: { label: "Conversion value", value: "$2.9M" },
  pills: ["AI copy", "Hook testing", "Ad variants", "Creative review"],
  tone: "peach",
  illustration: "chart",
  imageUrl:
    "https://vibe.filesafe.space/1796739051909256960/assets/88f295f2-3f19-4397-a218-bb15c8eb432c.png",
};

const CASE_LAUNCH: CaseItem = {
  tag: "Launch systems",
  badge: "5.5x ROAS",
  title: "Subscription launch & hook testing",
  body: "A tested launch system combining rapid hook testing and automated buyer routing that generated over $22,000 on $4,000 in spend.",
  metrics: { label: "Return on ad spend", value: "5.5x" },
  pills: ["Hook tests", "Checkout flow", "Launch email", "Order routing"],
  tone: "mint",
  illustration: "hooks",
  imageUrl:
    "https://vibe.filesafe.space/1796739051909256960/assets/2cf29ec9-d389-412f-af23-9832ad2fc56b.png",
};

const CASE_COMMUNITY: CaseItem = {
  tag: "Operations & support",
  badge: "3,000+ members",
  title: "Community operations & member triage",
  body: "Backend automation and AI-assisted member support for a marketing education community, answering routine queries and routing custom edge cases.",
  metrics: { label: "Members supported", value: "3,000+" },
  pills: ["Member triage", "Intake briefs", "Slack / Discord bot", "Retention"],
  tone: "lilac",
  illustration: "phone-queue",
};

const CASE_WORKFORCE: CaseItem = {
  tag: "Custom tracking",
  badge: "Board reporting",
  title: "Workforce development & participation tracking",
  body: "Campaign management and a custom app that brought in 3,000+ registrants and automated verified attendance reporting to board funders.",
  metrics: { label: "Registrations", value: "3,000+" },
  pills: ["Custom app", "Funder reporting", "SMS reminders", "Automated intake"],
  tone: "sky",
  illustration: "score",
  imageUrl:
    "https://vibe.filesafe.space/1796739051909256960/assets/659e8c53-f37a-4cdc-a580-a92da98057c4.png",
};

const TONE_BG = {
  peach:
    "bg-gradient-to-br from-[oklch(0.97_0.035_55)] via-[oklch(0.985_0.015_55)] to-[oklch(0.96_0.03_75)] border-peach/50",
  mint: "bg-gradient-to-br from-[oklch(0.97_0.04_165)] via-[oklch(0.985_0.015_165)] to-[oklch(0.95_0.035_180)] border-mint/50",
  lilac:
    "bg-gradient-to-br from-[oklch(0.97_0.035_300)] via-[oklch(0.985_0.015_300)] to-[oklch(0.96_0.025_320)] border-lilac/50",
  sky: "bg-gradient-to-br from-[oklch(0.97_0.03_230)] via-[oklch(0.985_0.01_230)] to-[oklch(0.96_0.025_250)] border-border",
};

export function ProofSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-24">
      {/* Taffy-style pill header */}
      <div className="flex flex-col items-start">
        <span className="pill-label flex w-fit items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          What our AI processes delivered
        </span>
        <h2 className="mt-4 max-w-3xl text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-foreground">
          The systems we built and the results they{" "}
          <span className="font-serif font-normal italic text-sky">delivered.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          These are the AI processes, campaign systems, and automated pipelines we set up for
          clients — and the real numbers they produced once they were running.
        </p>
      </div>

      {/* Taffy Bento 2-column large cards top + 2-column bottom */}
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {/* Card 1: Large Ecommerce card with chart illustration */}
        <div
          className={`taffy-lift relative flex flex-col justify-between overflow-hidden rounded-[32px] border p-8 shadow-[0_18px_40px_-20px_oklch(0.16_0.005_260_/_0.08)] backdrop-blur-sm sm:p-10 ${TONE_BG[CASE_ECOMMERCE.tone]}`}
        >
          {/* Top visual graphic styled like Taffy bento */}
          <div className="relative mb-8 overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-5 shadow-sm backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold text-foreground">ROAS & Conversion Value</span>
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                4.8× average
              </span>
            </div>

            {/* Sparkline & metric view */}
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Recorded value
                </p>
                <p className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  $2.9M
                </p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100/80 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                  ▲ +142% vs baseline
                </span>
                <p className="mt-1 text-[11px] text-muted-foreground">ad spend: $426K</p>
              </div>
            </div>

            {/* Simulated smooth SVG area chart */}
            <div className="mt-4 h-24 w-full">
              <svg
                viewBox="0 0 400 100"
                className="h-full w-full overflow-visible"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.72 0.17 150)" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="oklch(0.72 0.17 150)" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,85 C50,80 90,65 140,55 C190,45 230,50 280,30 C330,12 370,18 400,8 L400,100 L0,100 Z"
                  fill="url(#chartGrad)"
                />
                <path
                  d="M0,85 C50,80 90,65 140,55 C190,45 230,50 280,30 C330,12 370,18 400,8"
                  fill="none"
                  stroke="oklch(0.35 0.12 155)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="400" cy="8" r="4.5" fill="oklch(0.35 0.12 155)" />
              </svg>
            </div>

            <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Week 1 · Launch</span>
              <span>Week 4 · Iteration</span>
              <span>Week 8 · Scale</span>
            </div>
          </div>

          {/* Text and badges */}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-amber-600">⚡</span>
              <h3 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                {CASE_ECOMMERCE.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75 sm:text-base">
              {CASE_ECOMMERCE.body}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {CASE_ECOMMERCE.pills.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-black/5 bg-white/80 px-3 py-1 text-xs font-semibold text-foreground/80 shadow-2xs"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card 2: Hook testing & UGC Ad variants */}
        <div
          className={`taffy-lift relative flex flex-col justify-between overflow-hidden rounded-[32px] border p-8 shadow-[0_18px_40px_-20px_oklch(0.16_0.005_260_/_0.08)] backdrop-blur-sm sm:p-10 ${TONE_BG[CASE_LAUNCH.tone]}`}
        >
          {/* Top visual: Hook test cards like Taffy creator & UGC ads mockup */}
          <div className="relative mb-8 overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-5 shadow-sm backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div>
                <p className="text-xs font-bold text-foreground">Hook test · 3 AI variants</p>
                <p className="text-[11px] text-muted-foreground">
                  Spend: $4,000 → Revenue: $22,000+
                </p>
              </div>
              <span className="font-serif text-xs italic text-muted-foreground">week 2 test</span>
            </div>

            {/* Variant 1 Winner */}
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-50/50 p-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-xs font-bold text-white shadow-2xs">
                A
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-foreground">
                  “I let AI manage my Monday morning inbox for 30 days”
                </p>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-emerald-200">
                  <div className="h-full w-[88%] rounded-full bg-emerald-600" />
                </div>
              </div>
              <div className="text-right">
                <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white uppercase">
                  winner
                </span>
                <p className="text-xs font-extrabold text-emerald-900">4.8% CTR</p>
              </div>
            </div>

            {/* Variant 2 */}
            <div className="mt-2 flex items-center gap-3 rounded-xl border border-border/50 bg-white/70 p-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/5 text-xs font-bold text-foreground">
                B
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-foreground/80">
                  “Stop rewriting your launch emails every single time”
                </p>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                  <div className="h-full w-[58%] rounded-full bg-foreground/60" />
                </div>
              </div>
              <p className="text-xs font-semibold text-muted-foreground">3.1% CTR</p>
            </div>

            {/* Variant 3 */}
            <div className="mt-2 flex items-center gap-3 rounded-xl border border-border/50 bg-white/70 p-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/5 text-xs font-bold text-foreground">
                C
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-foreground/80">
                  “The exact AI skill we use to brief our sales team”
                </p>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                  <div className="h-full w-[42%] rounded-full bg-foreground/40" />
                </div>
              </div>
              <p className="text-xs font-semibold text-muted-foreground">2.2% CTR</p>
            </div>
          </div>

          {/* Text and badges */}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-emerald-600">⚡</span>
              <h3 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                {CASE_LAUNCH.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75 sm:text-base">
              {CASE_LAUNCH.body}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {CASE_LAUNCH.pills.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-black/5 bg-white/80 px-3 py-1 text-xs font-semibold text-foreground/80 shadow-2xs"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card 3: Community Operations with Live Queue Mockup */}
        <div
          className={`taffy-lift relative flex flex-col justify-between overflow-hidden rounded-[32px] border p-8 shadow-[0_18px_40px_-20px_oklch(0.16_0.005_260_/_0.08)] backdrop-blur-sm sm:p-10 ${TONE_BG[CASE_COMMUNITY.tone]}`}
        >
          {/* Top visual: Today's queue & automated triage */}
          <div className="relative mb-8 overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-5 shadow-sm backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div>
                <p className="text-xs font-bold text-foreground">Community Operations Queue</p>
                <p className="text-[11px] text-muted-foreground">3,000+ member education group</p>
              </div>
              <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-900">
                AI + Human triage
              </span>
            </div>

            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-white/80 px-3 py-2 text-xs border border-border/40">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-muted-foreground">
                    09:15
                  </span>
                  <span className="font-medium text-foreground">
                    New member access & welcome sequence
                  </span>
                </div>
                <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Auto-routed
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-white/80 px-3 py-2 text-xs border border-border/40">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-muted-foreground">
                    11:40
                  </span>
                  <span className="font-medium text-foreground">
                    Billing exception & custom seat request
                  </span>
                </div>
                <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  Operator flagged
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-white/80 px-3 py-2 text-xs border border-border/40">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-muted-foreground">
                    14:00
                  </span>
                  <span className="font-medium text-foreground">
                    Weekly content drop & event reminders
                  </span>
                </div>
                <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Delivered
                </span>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-purple-600">⚡</span>
              <h3 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                {CASE_COMMUNITY.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75 sm:text-base">
              {CASE_COMMUNITY.body}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {CASE_COMMUNITY.pills.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-black/5 bg-white/80 px-3 py-1 text-xs font-semibold text-foreground/80 shadow-2xs"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card 4: Workforce Development with Funder Reporting Score */}
        <div
          className={`taffy-lift relative flex flex-col justify-between overflow-hidden rounded-[32px] border p-8 shadow-[0_18px_40px_-20px_oklch(0.16_0.005_260_/_0.08)] backdrop-blur-sm sm:p-10 ${TONE_BG[CASE_WORKFORCE.tone]}`}
        >
          {/* Top visual: Funder report score & metrics widget */}
          <div className="relative mb-8 overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-5 shadow-sm backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div>
                <p className="text-xs font-bold text-foreground">Funder Participation Report</p>
                <p className="text-[11px] text-muted-foreground">
                  Workforce Development Initiative
                </p>
              </div>
              <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-900">
                Live verification
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-border/40 bg-white/90 p-3">
                <p className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                  3,140
                </p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Registered
                </p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/60 p-3">
                <p className="text-2xl font-extrabold tracking-tight text-emerald-800 sm:text-3xl">
                  84%
                </p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                  Verified intake
                </p>
              </div>
              <div className="rounded-xl border border-border/40 bg-white/90 p-3">
                <p className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                  100%
                </p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Funder audited
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-lg bg-black/[0.03] px-3 py-1.5 text-[11px] text-muted-foreground">
              <span>App: Custom React + SMS attendance check-in</span>
              <span className="font-semibold text-emerald-700">Board approved ✓</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-sky-600">⚡</span>
              <h3 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                {CASE_WORKFORCE.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75 sm:text-base">
              {CASE_WORKFORCE.body}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {CASE_WORKFORCE.pills.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-black/5 bg-white/80 px-3 py-1 text-xs font-semibold text-foreground/80 shadow-2xs"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
