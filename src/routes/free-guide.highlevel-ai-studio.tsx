import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  Copy,
  GitBranch,
  Layers,
  LayoutTemplate,
  MonitorSmartphone,
  ShoppingBag,
  Workflow,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/site/SiteHeader";
import { IMG } from "@/lib/site-content";

const TITLE = "How I built a full sales funnel in HighLevel AI Studio with ChatGPT | Subtasks.ai";
const DESCRIPTION =
  "A step-by-step guide to building a branded sales funnel with ChatGPT, Framer design references, GitHub and HighLevel AI Studio, from the sales page to checkout, upsells and customer access.";
const GIT_DOC =
  "https://help.gohighlevel.com/support/solutions/articles/155000009214-how-to-use-git-sync-in-ai-studio";
const PAY_DOC =
  "https://help.gohighlevel.com/support/solutions/articles/155000009049-accept-payments-in-ai-studio";
const PUBLISH_DOC =
  "https://help.gohighlevel.com/support/solutions/articles/155000007587-ai-studio-in-highlevel";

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

const steps = [
  { id: "references", num: "01", label: "Gather your references", tool: "Framer + your funnel" },
  { id: "design-system", num: "02", label: "Extract the design system", tool: "ChatGPT" },
  { id: "connect", num: "03", label: "Connect the project", tool: "AI Studio + GitHub" },
  { id: "map", num: "04", label: "Map the customer journey", tool: "ChatGPT" },
  { id: "build", num: "05", label: "Build the pages", tool: "ChatGPT + code" },
  { id: "sync", num: "06", label: "Push and review", tool: "GitHub + AI Studio" },
  { id: "payments", num: "07", label: "Connect the payments", tool: "HighLevel" },
  { id: "launch", num: "08", label: "Test and publish", tool: "HighLevel" },
] as const;

const prompts = {
  brand: `Study the design reference I've shared: [URL, screenshots, or authorized template files].

Extract a reusable design system for [brand name]. Document:
- Typography: font families, sizes, weights, hierarchy and line heights.
- Palette: backgrounds, text, accents, gradients and contrast.
- Layouts: hero, comparison cards, benefits, product showcase, pricing, FAQ and checkout.
- Components: buttons, icons, borders, shadows, card radii and responsive spacing.
- Motion: scrolling entrances, hover states and reduced-motion behavior.

If you can access my Framer project through an approved MCP connection, inspect its actual components and styles. Otherwise use the supplied references. Don't invent unavailable fonts, assets or implementation details. Use the reference as inspiration or apply the licensed template I supplied. Keep my own brand and offer distinct. Give me the design system before building.`,
  repo: `Inspect my connected GitHub repository: [owner/repository URL].

Identify the framework, router, project instructions, existing pages, design tokens and reusable components. Confirm the branch AI Studio is connected to.

Do not edit anything yet. List the files and routes you would add, the existing files you would need to touch, and how you will preserve the published homepage and existing functionality. Reuse existing dependencies where possible. Do not access or expose secrets.`,
  map: `Here is my existing sales funnel and its page URLs: [paste links or upload page copy].
My main product, bumps, upsells, downsells, prices and subscription terms are: [paste offer inventory].

Create a page inventory and a complete route map. For each page list its purpose, all original sections, associated product or price, accept destination, decline destination and any payment or fulfillment dependency. Preserve every section and all offer terms. Do not shorten the copy or invent claims. Flag any missing copy, pricing or routing information for my review before you build.`,
  build: `Build the approved funnel as separate routes inside my existing HighLevel AI Studio project, using its current framework and the approved design system.

Keep the original sales copy, full section structure, FAQs, testimonials, offer detail, pricing, order bumps and legal disclosures intact. Restyle the sections, not just their colors. Reuse the site's typography, responsive layouts, gradients and button styles. Create original or authorized product visuals where needed, and add subtle accessible animations.

Keep the existing site intact. Make reusable native components, scope new styles to the funnel, make each page mobile responsive, and wire the offer accept/decline destinations to the approved map. For payment actions, prepare labeled integration points only; never collect card data directly, simulate a successful purchase, or bypass payment verification. Do not publish yet.`,
  visuals: `Review the product visuals on each funnel page against the new design system. For each image, tell me what it needs to communicate and propose a visual format that matches the page.

Create original product mockups, dashboards, template galleries, comparison panels or creator grids using the assets and details I provided. Keep the product descriptions accurate. Do not add fake customer results, logos, testimonials, or figures. Use optimized image formats, useful alt text, and a consistent visual style. Replace only the approved assets.`,
  revision: `Review [page route] against [reference and original page]. Keep all copy and sections. Improve the layouts, typography, visual assets, spacing and mobile behavior. Fix any flashing of old styles or invisible content before hydration. Check reduced-motion preferences. Show me what changed and test the page before committing.`,
  push: `Review the latest commit on my connected GitHub branch. Compare your changes with the current project so that none of my recent edits are lost.

Run the available build and routing checks. Commit only the approved funnel additions and necessary route registration. Push a normal commit to the branch connected to AI Studio; never force-push or rewrite history. Verify that each new route, its components and assets are present in the remote tree. Report the commit link, new page URLs, test results, and anything I still need to configure. Do not publish for me.`,
  payments: `Use AI Studio's native payment integration for this project. Connect the existing HighLevel catalog items to the approved funnel map. Start in Test mode.

Main offer: [product and price].
Order bumps: [optional products and prices].
Upsells and downsells: [products, recurring terms, trial terms, and accepted/declined destinations].

Use the supported hosted checkout and saved-payment-method flow where available. Only advance on a verified payment result; retain the correct original order context for upsells. Do not insert card inputs or hardcode credentials. Make each charge and recurring term clear, prevent duplicate purchases, and show the correct order summary. Configure the confirmation and customer-access flow after a verified order. Stop for review if any offer type or routing behavior is not supported in this project's payment setup.`,
  test: `Create a test matrix for every purchase path using my approved route map. Include the main offer alone, each optional bump and both bumps, every upsell accept and decline route, the downsell, recurring offers and trial terms, failed payment, double-click, refresh, expired session and mobile checkout.

For each, list the expected charges, next page, HighLevel order/contact records, access and confirmation email. Identify which tests require the configured provider's test credentials. Never charge a real card, send live customer emails or publish. Mark a test passed only after you actually observe the expected result.`,
};

const plan = [
  ["Sales page", "/offer", "Go to checkout", "Leave page"],
  ["Checkout", "/checkout", "DFY pack", "Stay on checkout"],
  ["Upsell 1", "/dfypack", "Portfolio expansion", "Exclusive offer"],
  ["Downsell", "/dfypack-exclusiveoffer", "Portfolio expansion", "Portfolio expansion"],
  ["Upsell 2", "/portfolioexpansion", "Membership", "Membership"],
  ["Membership", "/platinumcluboffer", "Confirmation", "Free trial"],
  ["Trial downsell", "/platinumclub-freetrial", "Confirmation", "Confirmation"],
  ["Confirmation", "/aiinfluencer-confirmed", "Customer portal", "—"],
] as const;

const checks = [
  "Every original section, offer detail, and product price matches the approved source.",
  "All pages open directly and look correct on mobile, tablet, and desktop.",
  "CTA destinations, accepting and declining offers, and the downsell paths are correct.",
  "Main purchase, every bump, accepted upsells, and recurring offers use the verified test order.",
  "Failed or expired payments cannot reach a fake success page; repeated clicks do not duplicate charges.",
  "Trial length, renewal price, and cancellation terms are visible and match the product catalog.",
  "The correct contact, order and purchased-product records appear in HighLevel.",
  "The confirmation email and portal access work for the test buyer.",
  "The published domain and all route URLs work; the previous funnel will not receive unintended traffic.",
];

function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }
  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2800);
    return () => window.clearTimeout(timer);
  }, [status]);
  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="taffy-secondary shrink-0 gap-1.5 px-3 py-2 text-xs"
    >
      {status === "copied" ? (
        <Check className="size-3.5" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5" aria-hidden="true" />
      )}
      {status === "copied" ? "Copied" : status === "error" ? "Copy unavailable" : label}
    </button>
  );
}

function PromptBlock({
  title,
  text,
  open = false,
}: {
  title: string;
  text: string;
  open?: boolean;
}) {
  const [expanded, setExpanded] = useState(open);
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white">
      <div className="flex items-center justify-between gap-3 p-3.5 md:px-4">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="flex min-w-0 flex-1 items-center gap-2 text-left text-[13px] font-semibold text-foreground"
        >
          {title}
          <ChevronDown
            className={
              "size-4 shrink-0 text-muted-foreground transition-transform " +
              (expanded ? "rotate-180" : "")
            }
            aria-hidden="true"
          />
        </button>
        <CopyButton text={text} />
      </div>
      {expanded && (
        <pre className="whitespace-pre-wrap break-words border-t border-border bg-secondary/55 p-4 font-mono text-[12px] leading-[1.75] text-foreground/85 md:p-5">
          {text}
        </pre>
      )}
    </div>
  );
}

function Tip({
  heading,
  children,
  warning = false,
}: {
  heading: string;
  children: ReactNode;
  warning?: boolean;
}) {
  return (
    <aside
      className={
        "rounded-2xl border border-border p-4 md:p-5 " + (warning ? "bg-peach/55" : "bg-mint/45")
      }
    >
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-foreground/70">
        {heading}
      </p>
      <div className="mt-2 text-[14px] leading-relaxed text-foreground/85">{children}</div>
    </aside>
  );
}

function Step({
  index,
  title,
  children,
}: {
  index: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
  title: string;
  children: ReactNode;
}) {
  const step = steps[index];
  return (
    <section id={step.id} className="relative scroll-mt-28 pl-12 md:pl-16">
      <span className="absolute left-0 top-0 grid size-9 place-items-center rounded-full border border-border bg-white font-mono text-[11px] font-semibold text-foreground md:size-11">
        {step.num}
      </span>
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          Step {step.num} · {step.label}
        </span>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-medium text-foreground/75">
          {step.tool}
        </span>
      </div>
      <h2 className="mt-3 text-[clamp(1.55rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.035em] text-foreground">
        {title}
      </h2>
      <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-muted-foreground md:text-base">
        {children}
      </div>
    </section>
  );
}

function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 marker:text-foreground/50">{children}</ul>;
}

function DocLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
    >
      {children}
      <ArrowUpRight className="size-3.5" aria-hidden="true" />
    </a>
  );
}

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
  const [completed, setCompleted] = useState<boolean[]>(() => checks.map(() => false));

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    steps.forEach((step) => {
      const el = document.getElementById(step.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const count = completed.filter(Boolean).length;
  const promptPack = Object.entries(prompts)
    .map(([key, value]) => key.toUpperCase() + "\n\n" + value)
    .join("\n\n--------------------\n\n");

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
                <em className="font-serif font-normal tracking-[-0.015em]">HighLevel AI Studio.</em>
              </h1>
              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                I wanted my sales page, checkout, order bumps and upsells to look like they belonged
                to the same brand. Instead of rebuilding each page in the traditional funnel editor,
                I used ChatGPT, a design reference, GitHub and one HighLevel AI Studio project.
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
              ["Tools", "ChatGPT · GitHub · HighLevel AI Studio"],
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
        <div className="mx-auto mt-14 grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[200px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <nav aria-label="Guide sections" className="sticky top-28 space-y-2">
              <p className="mb-4 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                On this page
              </p>
              {steps.map((step) => (
                <a
                  key={step.id}
                  href={"#" + step.id}
                  onClick={() => setActive(step.id)}
                  aria-current={active === step.id ? "location" : undefined}
                  className={
                    "block rounded-xl px-3 py-2 text-[13px] leading-tight " +
                    (active === step.id
                      ? "bg-white font-semibold text-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-white/60 hover:text-foreground")
                  }
                >
                  {step.num} · {step.label}
                </a>
              ))}
              <div className="pt-4">
                <a className="text-xs font-semibold underline underline-offset-4" href="#checklist">
                  Launch checklist
                </a>
              </div>
            </nav>
          </aside>

          <article className="relative min-w-0 space-y-16 pb-8 before:absolute before:bottom-0 before:left-[17px] before:top-5 before:w-px before:bg-border md:before:left-[21px]">
            <Step index={0} title="Start with the design and the offer you already have.">
              <p>
                Don't start with a blank AI Studio prompt if you already have a funnel. I brought
                over the existing sales page and the rest of the offer pages so the AI could
                preserve what I was selling and concentrate on the new branding.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-peach/30 p-5">
                  <LayoutTemplate className="size-5 text-foreground" />
                  <h3 className="mt-3 font-semibold text-foreground">Design reference</h3>
                  <p className="mt-1 text-sm">
                    A Framer template you have permission to use, a URL, desktop and mobile
                    screenshots, logo, font choices, and existing brand assets.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-lilac/30 p-5">
                  <ShoppingBag className="size-5 text-foreground" />
                  <h3 className="mt-3 font-semibold text-foreground">Offer inventory</h3>
                  <p className="mt-1 text-sm">
                    Every sales and upsell page, actual pricing, product images, order bumps, legal
                    terms and customer access details.
                  </p>
                </div>
              </div>
              <p>
                Browse the reference and save examples of more than just its hero. Look at the
                benefit cards, product sections, comparisons, pricing and mobile layout. If you own
                an authorized template, share the relevant assets or files in addition to the link.
              </p>
              <Tip heading="If you have Framer MCP">
                Connect an approved Framer MCP tool in your compatible AI client and grant access
                only to the project you want to inspect. It can provide additional design context,
                depending on the tools available. A public URL and a few screenshots work as a
                fallback; MCP is not required for this method.
              </Tip>
            </Step>

            <Step index={1} title="Turn your reference into a design system, not a color swap.">
              <p>
                In the AI Influencer Publishing build, the reference informed the font choices,
                gradients, rounded cards, product mockups and different section layouts. That way,
                the checkout and upsells felt like part of the sales page rather than a collection
                of unrelated templates.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  [
                    "Typography",
                    "Large, tight headlines; softer body type; expressive serif accents.",
                  ],
                  ["Layout", "Bento cards, split panels, comparison rows and product showcases."],
                  ["Details", "Mint, peach and lilac accents; rounded corners; pill buttons."],
                ].map(([title, body], i) => (
                  <div
                    key={title}
                    className={
                      "rounded-2xl border border-border p-4 " +
                      ["bg-mint/40", "bg-peach/40", "bg-lilac/40"][i]
                    }
                  >
                    <p className="font-semibold text-foreground">{title}</p>
                    <p className="mt-2 text-sm">{body}</p>
                  </div>
                ))}
              </div>
              <PromptBlock title="Prompt 01 · Analyze the branding" text={prompts.brand} open />
              <Tip heading="Approve the system first">
                Ask to see the visual direction before generating seven pages. A licensed template
                can supply reusable assets; a reference from another brand should guide the design
                rather than become a pixel-for-pixel copy.
              </Tip>
            </Step>

            <Step index={2} title="Connect AI Studio and ChatGPT through GitHub.">
              <p>
                The main build lives in one AI Studio project. GitHub carries the project files and
                version history between AI Studio and the AI coding environment where you ask
                ChatGPT to build the pages.
              </p>
              <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-foreground">
                <li>
                  Open the HighLevel sub-account where you want to sell the offer and create or open
                  an AI Studio project.
                </li>
                <li>
                  From the project menu, open{" "}
                  <strong className="text-foreground">More → Git</strong>, choose GitHub, and
                  authorize the account or organization. Give access only to the repository you want
                  to work with.
                </li>
                <li>
                  Check the repository and connected branch (normally{" "}
                  <code className="text-xs text-foreground">main</code>) and enable automatic
                  push/pull, if desired.
                </li>
                <li>
                  Connect GitHub to ChatGPT or your coding-capable AI client and select that
                  repository. The connection needs permission to write code and commits; read-only
                  access will not push changes.
                </li>
                <li>
                  Copy the repository link into your chat and ask for a read-only project inspection
                  first.
                </li>
              </ol>
              <PromptBlock
                title="Prompt 02 · Inspect the repository before editing"
                text={prompts.repo}
              />
              <div className="grid gap-2 rounded-2xl border border-border bg-white p-4 sm:grid-cols-3">
                {[
                  ["AI Studio", "Create the project"],
                  ["GitHub", "Sync the source"],
                  ["ChatGPT", "Develop and commit"],
                ].map(([a, b], i) => (
                  <div key={a} className="flex items-center gap-2 rounded-xl bg-secondary/65 p-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white font-mono text-xs text-foreground">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-foreground">{a}</p>
                      <p className="text-[11px] leading-tight">{b}</p>
                    </div>
                  </div>
                ))}
              </div>
              <DocLink href={GIT_DOC}>Official HighLevel Git Sync instructions</DocLink>
            </Step>

            <Step index={3} title="Map every purchase, accept and decline path before building.">
              <p>
                A full funnel is a series of decisions, not just a collection of pages. In my
                project, the checkout had two optional bumps, the first upgrade had an exclusive
                downsell, and the membership had a free-trial alternative.
              </p>
              <div className="overflow-hidden rounded-2xl border border-border bg-white">
                <div className="border-b border-border bg-mint/35 px-4 py-3 text-sm font-semibold text-foreground">
                  Example route map · AI Influencer Publishing
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[570px] border-collapse text-left text-[12px] leading-relaxed">
                    <thead className="bg-secondary/70 text-foreground">
                      <tr>
                        {["Page", "Route", "Accept / success", "Decline / exit"].map((v) => (
                          <th key={v} scope="col" className="px-3 py-3 font-semibold">
                            {v}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {plan.map((row) => (
                        <tr key={row[1]} className="border-t border-border">
                          {row.map((v, i) => (
                            <td
                              key={i}
                              className={
                                "px-3 py-3 " +
                                (i === 0
                                  ? "font-semibold text-foreground"
                                  : i === 1
                                    ? "font-mono text-[10px]"
                                    : "")
                              }
                            >
                              {v}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p>
                The sales page is the entry route; the seven new funnel routes begin with checkout.
                If you migrate an existing funnel, use your current URLs as inputs, but decide which
                URLs the AI Studio project should use before connecting the domain.
              </p>
              <PromptBlock
                title="Prompt 03 · Inventory and map the entire funnel"
                text={prompts.map}
              />
              <Tip heading="Keep the path tied to the payment">
                The route map describes the intended destination. Accepting a paid upgrade must wait
                for the real payment result, not just navigate to the next page. Declines must not
                create a charge.
              </Tip>
            </Step>

            <Step index={4} title="Have ChatGPT build the pages inside the existing project.">
              <p>
                Give the AI the design system, the approved route map and your full source copy. Ask
                it to build native pages and reusable sections in your AI Studio repository. You do
                not need to recreate the pages in the old Sites funnel editor or paste JavaScript
                over an old page.
              </p>
              <PromptBlock
                title="Prompt 04 · Build the complete funnel"
                text={prompts.build}
                open
              />
              <h3 className="pt-2 font-semibold text-foreground">Update the visuals too.</h3>
              <p>
                In my DFY pack, the old graphics didn't fit the new page. We replaced them with
                modern creator portraits, template-library visuals, product previews and a filmstrip
                for the video content. This is where a rebrand becomes more than changing fonts and
                buttons.
              </p>
              <PromptBlock
                title="Prompt 05 · Redesign the product visuals"
                text={prompts.visuals}
              />
              <PromptBlock
                title="Prompt 06 · Refine a page without losing its content"
                text={prompts.revision}
              />
              <Tip heading="Avoid the branding flash" warning>
                Build the new design as the actual page markup and CSS so the visitor doesn't see an
                old theme before an overlay loads. Ask for initial-render and mobile checks, and
                preserve a reduced-motion option.
              </Tip>
            </Step>

            <Step index={5} title="Push the pages to GitHub, then review in AI Studio.">
              <p>
                Once you're happy with the designs, have ChatGPT register the routes, commit the
                approved files and push to the branch connected to AI Studio. It should preserve
                current site changes, not replace the whole project.
              </p>
              <PromptBlock title="Prompt 07 · Commit, push and verify" text={prompts.push} />
              <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-foreground">
                <li>
                  Check the commit and page files on GitHub. Verify that the intended branch
                  actually contains them.
                </li>
                <li>
                  Open AI Studio's project Git settings and pull the latest commit if automatic sync
                  hasn't happened.
                </li>
                <li>
                  Wait for the preview build. Refresh the preview and open each new route by its
                  path.
                </li>
                <li>
                  Review the desktop and mobile states, all page content, animation and internal
                  links. Fix defects before setting up or publishing payments.
                </li>
              </ol>
              <Tip heading="My biggest lesson: don't let the editor overwrite the commit" warning>
                If pages disappear after a later AI Studio edit, inspect the current branch and sync
                history before asking the AI to rebuild. A newer version may not include the
                external changes. Pull or reconcile the latest version, restore only missing files,
                and avoid force pushing over either version.
              </Tip>
            </Step>

            <Step index={6} title="Configure the actual payment flow inside AI Studio.">
              <p>
                Having a checkout design does not mean accepting payments. For this project I
                separated the page-building work from the payment setup. The payment integration
                needs real HighLevel products and a supported provider, not a form that simply links
                to the next page.
              </p>
              <div className="space-y-3">
                <div className="rounded-2xl border border-border bg-white p-5">
                  <h3 className="font-semibold text-foreground">1. Add your products and prices</h3>
                  <p className="mt-2 text-sm">
                    Create the main product, optional bumps, one-time upgrades, recurring membership
                    and trial terms in the sub-account's payment catalog. Review the amounts and
                    billing intervals.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-white p-5">
                  <h3 className="font-semibold text-foreground">
                    2. Enable the project's payments
                  </h3>
                  <p className="mt-2 text-sm">
                    In AI Studio, open More → Payments and enable the feature. Review the connected
                    provider, start in Test mode, and add the catalog products. You can also use the
                    built-in payment integration skill from the Builder chat.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-white p-5">
                  <h3 className="font-semibold text-foreground">
                    3. Bind checkout and post-purchase offers
                  </h3>
                  <p className="mt-2 text-sm">
                    Use AI Studio's supported checkout and upsell functions. Confirm that optional
                    extras, one-click purchases with a compatible provider, recurring offers, and
                    any free trial work in this specific project. Keep card entry on the
                    provider-managed checkout.
                  </p>
                </div>
              </div>
              <PromptBlock
                title="Prompt 08 · Configure the native payment integration"
                text={prompts.payments}
              />
              <p>
                Set up the post-payment workflows for the correct contact and product events. Tag
                and fulfill only the products actually purchased, send the order/access email and
                link to the customer portal. The confirmation page should load verified order
                details, not values inferred from the URL.
              </p>
              <DocLink href={PAY_DOC}>Official HighLevel AI Studio payments instructions</DocLink>
              <Tip heading="Payment setup is a separate milestone">
                Not every provider supports saved-card upsells in the same way. Verify order-bump
                and trial behavior before you promise it to customers. Never store card numbers or
                expose payment keys in GitHub.
              </Tip>
            </Step>

            <Step index={7} title="Test the entire funnel before switching to live payments.">
              <p>
                Test more than just the main purchase. You need to know whether the right offers are
                displayed and charged, whether the correct contact and order records are created,
                and whether the buyer receives exactly what they paid for.
              </p>
              <PromptBlock title="Prompt 09 · Make a complete test matrix" text={prompts.test} />
              <div
                id="checklist"
                className="scroll-mt-28 overflow-hidden rounded-3xl border border-border bg-white"
              >
                <div className="border-b border-border bg-mint/35 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 font-semibold text-foreground">
                      <ClipboardCheck className="size-5" /> Launch checklist
                    </h3>
                    <span className="font-mono text-xs text-foreground">
                      {count}/{checks.length}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Launch checklist progress"
                    aria-valuemin={0}
                    aria-valuemax={checks.length}
                    aria-valuenow={count}
                    className="mt-4 h-1.5 overflow-hidden rounded-full bg-white"
                  >
                    <div
                      className="h-full rounded-full bg-foreground transition-all"
                      style={{ width: (count / checks.length) * 100 + "%" }}
                    />
                  </div>
                </div>
                <div className="divide-y divide-border px-5">
                  {checks.map((check, i) => (
                    <label key={check} className="flex cursor-pointer items-start gap-3 py-3.5">
                      <input
                        type="checkbox"
                        checked={completed[i]}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setCompleted((prev) => prev.map((v, j) => (j === i ? checked : v)));
                        }}
                        className="mt-1 size-4 shrink-0 accent-foreground"
                      />
                      <span
                        className={
                          "text-sm leading-relaxed " +
                          (completed[i] ? "text-muted-foreground line-through" : "text-foreground")
                        }
                      >
                        {check}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-border p-4">
                  <p className="text-xs text-muted-foreground">
                    {count === checks.length
                      ? "All items marked complete. Review before going live."
                      : "Mark these off as you verify your funnel."}
                  </p>
                  <button
                    type="button"
                    className="text-xs font-semibold text-foreground underline underline-offset-4"
                    onClick={() => setCompleted(checks.map(() => false))}
                  >
                    Reset
                  </button>
                </div>
              </div>
              <p>
                When all tests pass, switch to live payments when you're ready. Use the project's
                publishing and domain settings to publish the approved version. If you're moving a
                domain away from the traditional funnel, confirm the new routes and cutover plan
                before redirecting traffic. Check the live URLs again after publishing.
              </p>
              <DocLink href={PUBLISH_DOC}>
                Official HighLevel publishing and domain instructions
              </DocLink>
              <Tip heading="Keep the old funnel until the new one is verified">
                The original pages can serve as a fallback while you test the new project. Don't
                remove the old funnel or route live traffic to an unfinished checkout.
              </Tip>
            </Step>
          </article>
        </div>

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
