import {
  AlertCircle,
  Clock,
  RefreshCw,
  Sparkles,
  Target,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/dfy-ai-launch/Reveal";
import { RoleMarquee } from "@/components/dfy-ai-launch/MarqueeRow";
import { IMG, OVERVIEW_POINTS, PAIN_POINTS, ROLES } from "@/lib/dfy-ai-launch-content";

const PAIN_ICONS: LucideIcon[] = [AlertCircle, Zap, Clock, Target, Sparkles, RefreshCw];
const OVERVIEW_ICONS: LucideIcon[] = [Clock, Target, Sparkles];

export function DfyProblem() {
  return (
    <>
      {/* Is this you */}
      <section className="px-5 pb-24 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="m-eyebrow mb-4">Is this you?</p>
            <h2 className="m-h2">
              Does Your Experience with AI Feel More Frustrating Than Futuristic?
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {PAIN_POINTS.map((p, i) => {
              const Icon: LucideIcon = PAIN_ICONS[i] ?? AlertCircle;
              return (
                <Reveal key={p} delay={(i % 3) * 0.1}>
                  <div className="m-card h-full p-7">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#ff6a00] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-[16px] leading-relaxed text-[#0b0b0b]/80">{p}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.2} className="mt-10 text-center">
            <p className="m-accent-text text-lg font-semibold">sounds familiar?</p>
          </Reveal>
        </div>
      </section>

      {/* Introducing Mindly */}
      <section className="px-5 pb-24 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="m-eyebrow mb-4">Introducing Mindly</p>
            <h2 className="m-h2">
              The A-to-Z System for <span className="m-accent-text">High-Value</span> AI Results
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-[#0b0b0b]/65">
              Introducing our generative AI masterclass for all working professionals.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
            <Reveal>
              <div className="m-white-card flex h-full flex-col p-6">
                <div className="relative flex-1 overflow-hidden rounded-2xl">
                  <img
                    src={IMG.rolePrompt}
                    alt="Prompt engineer"
                    loading="lazy"
                    className="h-full min-h-[360px] w-full object-cover"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl bg-white/90 p-3 backdrop-blur">
                    <Sparkles className="h-4 w-4 text-[#ff6a00]" />
                    <span className="text-sm font-medium">Get ahead with generative AI</span>
                  </div>
                </div>
                <p className="mt-6 text-[15px] leading-relaxed text-[#0b0b0b]/70">
                  Mastering prompt engineering unlocks a new wave of roles that blend creativity,
                  strategy, and automation.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {ROLES.map((r) => (
                    <span key={r.title} className="m-pill">
                      {r.title}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
            <div className="grid gap-4">
              {OVERVIEW_POINTS.map((o, i) => {
                const Icon: LucideIcon = OVERVIEW_ICONS[i] ?? Sparkles;
                return (
                  <Reveal key={o.title} delay={i * 0.1}>
                    <div className="m-card flex h-full items-start gap-5 p-7">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#ff6a00] shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">
                          {o.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#0b0b0b]/70">
                          {o.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="mt-10">
            <RoleMarquee items={ROLES} />
          </div>
        </div>
      </section>

      {/* Founder quote */}
      <section id="reviews" className="px-5 pb-24 md:px-8">
        <Reveal className="mx-auto max-w-4xl">
          <div className="m-white-card p-10 text-center md:p-14">
            <p className="text-2xl leading-relaxed text-[#0b0b0b] md:text-3xl">
              &ldquo;My manager was blown away. I used a technique from Module 4 to generate a full
              marketing strategy in an afternoon. This course didn&apos;t just teach me AI, it got
              me noticed.&rdquo;
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <img
                src={IMG.cooperAvatar}
                alt="Cooper Geidt"
                loading="lazy"
                className="h-12 w-12 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="font-semibold">Cooper Geidt</p>
                <p className="text-sm text-[#0b0b0b]/60">Senior Prompt Engineer</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
