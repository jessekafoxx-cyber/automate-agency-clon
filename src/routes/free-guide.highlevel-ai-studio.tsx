import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  Layers,
  LayoutTemplate,
  MonitorSmartphone,
  Workflow,
} from "lucide-react";
import { useState } from "react";
import { CopyButton } from "@/components/free-guide/CopyButton";
import { GuideBody } from "@/components/free-guide/GuideBody";
import { Logo } from "@/components/site/SiteHeader";
import { IMG } from "@/lib/site-content";
import { prompts, steps } from "@/lib/guide-content";

const TITLE = "How I built a full sales funnel in AI Studio with ChatGPT | Subtasks.ai";
const DESCRIPTION =
  "A step-by-step guide to building a branded sales funnel with ChatGPT, Framer design references, GitHub and AI Studio, from the sales page to checkout, upsells and customer access.";

export const Route = createFileRoute("/free-guide/highlevel-ai-studio")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://subtasks.ai/free-guide/highlevel-ai-studio" }],
  }),
  component: GuidePage,
});

const promptPack = Object.entries(prompts)
  .map(([key, value]) => key.toUpperCase() + "\n\n" + value)
  .join("\n\n--------------------\n\n");

function FunnelPreview() {
  return (
    <figure className="mx-auto w-full max-w-[520px]">
      <div className="overflow-hidden rounded-[28px] border border-white bg-white/65 p-4 shadow-[0_28px_70px_-28px_rgba(25,20,35,0.3)] backdrop-blur-xl md:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-peach" />
            <span className="size-2.5 rounded-full bg-lilac" />
            <span className="size-2.5 rounded-full bg-mint" />
          </div>
          <span className="rounded-full bg-secondary px-3 py-1 font-mono text-[10px] text-muted-foreground">
            AI Studio · project
          </span>
          <GitBranch className="size-4 text-muted-foreground" aria-hidden="true" />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-[1.17fr_1fr]">
          <div className="rounded-2xl border border-border bg-gradient-to-br from-mint via-white to-peach p-4">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-foreground/80">
              <span className="grid size-5 place-items-center rounded-full bg-white">
                <LayoutTemplate className="size-3" />
              </span>
              Sales page
            </div>
            <div className="my-5 font-display text-[clamp(1.5rem,3vw,2.1rem)] font-bold leading-[1.03] tracking-[-0.05em] text-foreground">
              Your offer.
              <br />
              <em className="font-serif font-normal">Your brand.</em>
            </div>
            <div aria-hidden="true" className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-foreground/15" />
              <div className="h-1.5 w-3/4 rounded-full bg-foreground/15" />
              <div className="mt-4 w-fit rounded-full bg-foreground px-3 py-2 text-[10px] font-semibold text-white">
                Get started →
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2" aria-hidden="true">
              <div className="h-12 rounded-lg border border-white bg-white/75" />
              <div className="h-12 rounded-lg border border-white bg-lilac/70" />
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-white p-3">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold text-foreground/75">
              <Workflow className="size-3.5" /> Customer journey
            </p>
            <div className="mt-3 space-y-2">
              {[
                ["Checkout", "Main offer + bumps", "bg-mint/60"],
                ["DFY pack", "Accept / decline", "bg-peach/55"],
                ["Exclusive offer", "Downsell", "bg-lilac/55"],
                ["Membership", "Recurring", "bg-mint/60"],
                ["Confirmation", "Portal access", "bg-secondary"],
              ].map(([title, desc, color], i) => (
                <div key={title} className="flex items-center gap-2">
                  <span
                    className={
                      "grid size-6 shrink-0 place-items-center rounded-lg font-mono text-[10px] font-semibold " +
                      color
                    }
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold leading-tight text-foreground">
                      {title}
                    </p>
                    <p className="mt-0.5 text-[9px] leading-tight text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-lilac/40 px-3 py-2.5 text-[11px] font-medium text-foreground">
          <span className="flex items-center gap-1.5">
            <GitBranch className="size-3.5" />
            GitHub → AI Studio
          </span>
          <span className="flex items-center gap-1.5">
            <Layers className="size-3.5" /> One design system
          </span>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted-foreground">
        Illustrative project preview · Sales page, checkout and post-purchase offers
      </figcaption>
    </figure>
  );
}

function GuidePage() {
  const [active, setActive] = useState<string>(steps[0].id);

  return (
    <div className="taffy min-h-screen overflow-x-clip text-foreground" id="top">
      <header className="sticky top-0 z-50 border-b border-white/80 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-2 md:px-8">
          <Logo className="h-12" />
          <a
            href="#guide"
            className="hidden text-xs font-semibold text-muted-foreground hover:text-foreground sm:block"
          >
            Free guide · AI-powered funnel build
          </a>
          <a href="/ai-work-sprints" className="taffy-cta gap-2 px-4 py-2.5 text-xs md:px-5">
            Work with us <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </header>
      <main>
        <section className="relative mx-auto max-w-7xl px-5 pb-5 pt-12 md:px-8 md:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Free guide · 8-step workflow
              </p>
              <h1 className="mt-5 max-w-[17ch] text-[clamp(2.65rem,5.5vw,4.6rem)] font-semibold leading-[0.99] tracking-[-0.048em] text-balance">
                How I built an entire sales funnel in{" "}
                <em className="font-serif font-normal tracking-[-0.015em]">AI Studio.</em>
              </h1>
              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                I wanted my sales page, checkout, order bumps and upsells to look like they belonged
                to the same brand. Instead of rebuilding each page in the traditional funnel editor,
                I used ChatGPT, a design reference, GitHub and one AI Studio project.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <img
                  src={IMG.founder}
                  alt="Jesseka Foxx"
                  className="size-11 rounded-full border-2 border-white object-cover object-top shadow-sm"
                />
                <div>
                  <p className="text-sm font-semibold">Jesseka Foxx</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Subtasks.ai · AI operations tutorials
                  </p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                <a href="#guide" className="taffy-cta gap-2 px-6 py-3 text-sm">
                  Open the guide <ArrowDown className="size-4" />
                </a>
                <CopyButton text={promptPack} label="Copy all prompts" />
              </div>
            </div>
            <FunnelPreview />
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 border-y border-border py-6 md:grid-cols-4">
            {[
              ["Tools", "ChatGPT · GitHub · AI Studio"],
              ["Design input", "Framer template, URL or screenshots"],
              ["Output", "One project · full checkout funnel"],
              ["You will configure", "Payments · automations · publishing"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-2 text-sm font-medium leading-snug">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 rounded-3xl border border-border bg-white/85 p-5 md:p-7">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold">The workflow</p>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                8 steps
              </span>
            </div>
            <ol className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
              {steps.map((step, i) => (
                <li className="relative" key={step.id}>
                  {i < steps.length - 1 && (
                    <span
                      className="absolute left-10 right-0 top-4 hidden h-px bg-border lg:block"
                      aria-hidden="true"
                    />
                  )}
                  <a
                    href={"#" + step.id}
                    onClick={() => setActive(step.id)}
                    aria-current={active === step.id ? "step" : undefined}
                    className="group relative block"
                  >
                    <span
                      className={
                        "grid size-8 place-items-center rounded-full border font-mono text-[10px] transition-colors " +
                        (active === step.id
                          ? "border-foreground bg-foreground text-white"
                          : "border-border bg-white text-muted-foreground group-hover:border-foreground/40")
                      }
                    >
                      {step.num}
                    </span>
                    <p className="mt-2.5 text-[12px] font-semibold leading-tight">{step.label}</p>
                    <p className="mt-1 text-[10px] leading-snug text-muted-foreground">
                      {step.tool}
                    </p>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div id="guide" className="scroll-mt-24" />
        <GuideBody />

        <section className="mx-auto mt-16 max-w-6xl px-5 pb-16 md:px-8">
          <div className="grid items-center gap-8 rounded-[32px] border border-white bg-gradient-to-br from-mint/65 via-white to-lilac/65 p-7 shadow-[0_24px_60px_-40px_rgba(25,25,35,0.3)] md:grid-cols-[1.2fr_0.8fr] md:p-12">
            <div>
              <h2 className="max-w-xl text-[clamp(1.8rem,3.7vw,3.1rem)] font-semibold leading-tight tracking-[-0.04em]">
                Have a launch you need to{" "}
                <em className="font-serif font-normal">actually finish?</em>
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
                Subtasks.ai work sprints cover defined implementation projects, from sales pages and
                funnels to the automations that follow a sale.
              </p>
              <a href="/ai-work-sprints" className="taffy-cta mt-6 gap-2 px-6 py-3 text-sm">
                Explore AI work sprints <ArrowRight className="size-4" />
              </a>
            </div>
            <div className="rounded-2xl border border-white/80 bg-white/80 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <MonitorSmartphone className="size-5" /> Take the prompts with you
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Copy the complete collection into a new ChatGPT conversation and replace the example
                details with your own offer.
              </p>
              <div className="mt-4">
                <CopyButton label="Copy all 9 prompts" text={promptPack} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-border px-5 pb-10 pt-5 sm:flex-row sm:items-center md:px-8">
        <Logo className="h-12" />
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <a href="/privacy" className="hover:text-foreground">
            Privacy
          </a>
          <a href="/terms" className="hover:text-foreground">
            Terms
          </a>
          <a href="#top" className="hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
