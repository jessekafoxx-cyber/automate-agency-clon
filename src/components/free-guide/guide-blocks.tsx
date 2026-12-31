import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState, type ReactNode } from "react";
import { CopyButton } from "@/components/free-guide/CopyButton";
import { steps } from "@/lib/guide-content";

export function PromptBlock({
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

export function Tip({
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

export function Step({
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

export function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 marker:text-foreground/50">{children}</ul>;
}

export function DocLink({ href, children }: { href: string; children: ReactNode }) {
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
