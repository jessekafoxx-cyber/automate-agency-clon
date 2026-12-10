import { Play } from "lucide-react";
import { Reveal } from "@/components/dfy-ai-launch/Reveal";
import { IMG, NAV, STUDENT_AVATARS } from "@/lib/dfy-ai-launch-content";

export function DfyHeader() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-xl border border-[var(--m-border)] bg-white/85 px-4 py-2.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur-md">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0b0b0b] text-sm font-bold text-white">
            M
          </span>
          <span className="text-lg font-bold tracking-tight">Mindly</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="rounded-lg px-3 py-2 text-sm text-[#0b0b0b]/70 transition-colors hover:bg-black/5 hover:text-[#0b0b0b]"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#pricing" className="m-btn px-4 py-2 text-sm">
          Enroll now for $499
        </a>
      </div>
    </header>
  );
}

export function DfyHero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-16 md:px-8 md:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] opacity-60"
        style={{
          backgroundImage: `url(${IMG.texture})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      />
      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="m-pill">
            <span className="h-2 w-2 rounded-full bg-[#ff6a00]" /> Registrations ongoing
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-bold leading-[1.02] tracking-[-0.04em] text-balance md:text-7xl">
            Master Prompt Engineering in 6 Weeks &amp;{" "}
            <span className="m-accent-text">Supercharge</span> your career.
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-[var(--m-border)] bg-white p-4 text-left shadow-[0_20px_40px_-30px_rgba(0,0,0,0.3)]">
            <p className="text-[15px] text-[#0b0b0b]/80">
              Draft a LinkedIn message to connect with a{" "}
              <span className="text-[#ff6a00]">[job title]</span> at{" "}
              <span className="text-[#ff6a00]">[company]</span> for{" "}
              <span className="text-[#ff6a00]">[purpose]</span>.!
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#0b0b0b]/50">Tools</span>
              <span className="m-pill py-1 text-xs">ChatGPT</span>
              <span className="m-pill py-1 text-xs">Claude</span>
              <span className="m-pill py-1 text-xs">Gemini</span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#pricing" className="m-btn">
              Enroll now for $499
            </a>
            <a href="#curriculum" className="m-btn-ghost">
              View curriculum
            </a>
          </div>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <div className="flex -space-x-3">
              {STUDENT_AVATARS.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Student headshot"
                  loading="lazy"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <p className="text-sm text-[#0b0b0b]/70">2k+ professionals are already ahead of you.</p>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.35} className="relative mx-auto mt-16 max-w-4xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-[var(--m-border)] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)]">
          <img
            src={IMG.heroPoster}
            alt="Mindly course preview"
            loading="lazy"
            className="aspect-video w-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/10">
            <button
              type="button"
              aria-label="Play video"
              className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-[#0b0b0b] shadow-xl transition-transform hover:scale-105"
            >
              <Play className="ml-1 h-7 w-7 fill-current" />
            </button>
          </div>
        </div>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 text-sm text-[#0b0b0b]/60">
          <p>Limited time offer ends in</p>
          <span className="m-pill">Time&apos;s up</span>
        </div>
      </Reveal>
    </section>
  );
}
