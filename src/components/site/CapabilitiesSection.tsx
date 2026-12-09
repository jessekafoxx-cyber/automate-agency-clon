import { useState } from "react";
import { Reveal } from "./Reveal";

interface SystemPillar {
  chip: {
    type: "icons" | "avatars" | "dark" | "live";
    label: string;
    sublabel?: string;
  };
  headline: string;
  kicker: string;
  runBy: string;
  description: string;
}

const ON_BUSINESS_PILLARS: SystemPillar[] = [
  {
    chip: {
      type: "icons",
      label: "Agent · Web build",
      sublabel: "🌐 📄 ⚡",
    },
    headline: "Sales page system",
    kicker: "built and live",
    runBy: "Run by an AI agent",
    description:
      "A page that shows buyers your offer, your work, and a clear path to book or buy, built from your existing copy and approved answers.",
  },
  {
    chip: {
      type: "avatars",
      label: "Agent · Content",
      sublabel: "Scripts approved",
    },
    headline: "Video pipeline",
    kicker: "scripts to finished",
    runBy: "Run by an AI agent",
    description:
      "Your expertise or product demo turned into spokesperson videos, short clips, and promotional emails, ready for your approval.",
  },
  {
    chip: {
      type: "dark",
      label: "▲ Launch sync",
      sublabel: "All synced",
    },
    headline: "Launch campaign kit",
    kicker: "one date, every asset",
    runBy: "Run by AI ops",
    description:
      "Landing page, creative, email sequence, and checkout prepared together around one launch date, so nothing ships out of step.",
  },
  {
    chip: {
      type: "live",
      label: "● Creative agent",
      sublabel: "Weekly",
    },
    headline: "Creative testing loop",
    kicker: "angles from real buyers",
    runBy: "Run by an AI agent",
    description:
      "Fresh hook angles drawn from real customer questions, produced as ad variations and tested against each other every week.",
  },
];

const IN_BUSINESS_PILLARS: SystemPillar[] = [
  {
    chip: {
      type: "live",
      label: "● Follow-up agent",
      sublabel: "Always on",
    },
    headline: "Lead follow-up system",
    kicker: "answered, then routed",
    runBy: "Run by an AI agent",
    description:
      "Inquiries get an answer from your approved replies, open quotes get checked in on, and anything needing judgment goes to your team.",
  },
  {
    chip: {
      type: "avatars",
      label: "Onboarding agent",
      sublabel: "Per client",
    },
    headline: "Client intake brief",
    kicker: "ready before kickoff",
    runBy: "Run by an AI agent",
    description:
      "Access links sent, intake forms collected, and a one-page brief written for each coach or account manager before the first call.",
  },
  {
    chip: {
      type: "dark",
      label: "▲ Ops automation",
      sublabel: "CRM + Stripe",
    },
    headline: "Marketing automation stack",
    kicker: "forms, CRM, calendar, email",
    runBy: "Run by AI ops",
    description:
      "Your tools connected so the next step fires the moment a customer acts, with every handoff mapped and tested before launch.",
  },
  {
    chip: {
      type: "icons",
      label: "Ops · Reporting",
      sublabel: "📊 📈 🎯",
    },
    headline: "Campaign reporting view",
    kicker: "one weekly picture",
    runBy: "Run by AI ops",
    description:
      "Inquiries, bookings, and sales in one clear view, so you can see exactly where people stop moving forward.",
  },
];

function ChipBadge({ chip }: { chip: SystemPillar["chip"] }) {
  if (chip.type === "icons") {
    return (
      <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-600/15 bg-sky-50/80 px-3 py-1 text-xs font-semibold text-sky-900 shadow-2xs">
        <span className="text-[11px] tracking-tight">{chip.sublabel}</span>
        <span className="text-sky-700/80">·</span>
        <span>{chip.label}</span>
      </div>
    );
  }

  if (chip.type === "avatars") {
    return (
      <div className="inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-black/5 px-2.5 py-1 text-xs font-semibold text-foreground shadow-2xs">
        <div className="flex -space-x-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[9px] font-bold text-black ring-1 ring-white">
            ⚡
          </span>
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-rose-400 text-[9px] font-bold text-white ring-1 ring-white">
            AI
          </span>
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400 text-[9px] font-bold text-black ring-1 ring-white">
            ✓
          </span>
        </div>
        <span className="font-bold text-foreground">{chip.sublabel}</span>
      </div>
    );
  }

  if (chip.type === "dark") {
    return (
      <div className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold text-white shadow-xs">
        <span>{chip.label}</span>
      </div>
    );
  }

  // "live"
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-2xs">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
      <span>{chip.label}</span>
    </div>
  );
}

export function CapabilitiesSection() {
  const [activeTab, setActiveTab] = useState<"on" | "in">("on");

  const pillars = activeTab === "on" ? ON_BUSINESS_PILLARS : IN_BUSINESS_PILLARS;

  return (
    <section className="relative mx-auto max-w-[1240px] px-4 py-20 sm:px-6 md:py-28">
      {/* Outer Showcase Card matching Taffy styling */}
      <div className="relative isolate overflow-hidden rounded-[36px] border border-black/[0.07] bg-white/70 p-7 shadow-[0_30px_90px_-25px_rgba(0,0,0,0.06)] backdrop-blur-2xl sm:rounded-[48px] sm:p-12 md:p-16">
        {/* Dreamy Taffy Ambient Background Gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/4 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[oklch(0.93_0.06_165_/_0.85)] to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-10 h-[440px] w-[440px] rounded-full bg-gradient-to-br from-[oklch(0.94_0.055_55_/_0.8)] to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 h-[380px] w-[380px] rounded-full bg-gradient-to-br from-[oklch(0.93_0.045_300_/_0.7)] to-transparent blur-3xl"
        />

        {/* Top Header */}
        <Reveal className="relative z-10 flex flex-col items-center text-center">
          {/* Sparkle doodle */}
          <div className="mb-3 flex items-center justify-center text-amber-500" aria-hidden="true">
            <svg width="28" height="24" viewBox="0 0 28 24" fill="none">
              <path
                d="M14 2V8M5 6L9.5 10.5M23 6L18.5 10.5"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h2 className="text-[clamp(2.35rem,5.2vw,4.5rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-foreground">
            Systems you can measure,
            <span className="block font-serif font-normal italic text-sky">not just prompts</span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Every AI workflow connects to real tools and lands in your business week to week.
          </p>

          {/* Segmented Switcher for Work ON vs IN the business */}
          <div className="mt-9 inline-flex items-center rounded-full border border-black/8 bg-black/[0.04] p-1.5 shadow-inner">
            <button
              type="button"
              onClick={() => setActiveTab("on")}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-all ${
                activeTab === "on"
                  ? "bg-white text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Work on the business · Front-office
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("in")}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-all ${
                activeTab === "in"
                  ? "bg-white text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Work in the business · Back-office
            </button>
          </div>
        </Reveal>

        {/* 4 Pillars with vertical dividers, matching the Taffy reference */}
        <div className="relative z-10 mt-14 grid grid-cols-1 divide-y divide-black/[0.06] sm:grid-cols-2 sm:divide-y-0 sm:gap-6 lg:grid-cols-4 lg:divide-x lg:divide-black/[0.06] lg:gap-0">
          {pillars.map((pillar, i) => (
            <Reveal
              key={pillar.headline}
              delay={120 + i * 90}
              className="flex flex-col items-center text-center p-6 sm:p-8 lg:px-7"
            >
              {/* Floating chip above system name */}
              <div className="h-8 flex items-center justify-center">
                <ChipBadge chip={pillar.chip} />
              </div>

              {/* System delivered */}
              <div className="mt-5 flex flex-col items-center gap-1.5">
                <span className="text-[clamp(1.75rem,2.6vw,2.4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-foreground">
                  {pillar.headline}
                </span>
                <span className="font-serif text-lg sm:text-xl font-normal italic text-foreground/80">
                  {pillar.kicker}
                </span>
              </div>

              {/* Who runs it */}
              <p className="mt-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground">
                {pillar.runBy}
              </p>

              {/* Description */}
              <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-foreground/75">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Giant "Systems" Watermark in the background across bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 sm:-bottom-14 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-sans text-[clamp(6.5rem,19vw,19rem)] font-extrabold tracking-[-0.06em] text-neutral-900/[0.045] leading-none z-0"
        >
          Systems
        </div>

        {/* Center CTA button & curved arrow note */}
        <Reveal
          delay={140}
          className="relative z-10 mt-16 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 pt-4"
        >
          <a
            href="#ways"
            className="taffy-cta px-8 py-3.5 text-[15px] font-semibold transition-transform hover:scale-[1.02]"
          >
            See the two ways to work with us
          </a>

          {/* Curved hand-drawn arrow & note */}
          <div className="flex items-center gap-2 text-muted-foreground">
            <svg
              width="36"
              height="20"
              viewBox="0 0 36 20"
              fill="none"
              className="text-muted-foreground/70 -scale-y-100 rotate-12"
            >
              <path
                d="M2 14C10 2 24 2 34 16M34 16L27 15M34 16L32 9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-serif text-sm sm:text-base italic text-foreground/75">
              built for your stack, tested before launch
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
