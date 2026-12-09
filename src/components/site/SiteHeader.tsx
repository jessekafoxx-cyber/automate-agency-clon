import { Link } from "@tanstack/react-router";
import { CALENDLY_URL } from "@/lib/site-content";

const NAV = [
  { label: "AI Work Sprints", to: "/ai-work-sprints" },
  { label: "AI Operations Manager", to: "/ai-operations-manager" },
  { label: "Workshop", to: "/workshop" },
  { label: "Pricing", to: "/pricing" },
  { label: "Customers", to: "/customers" },
  { label: "About", to: "/about" },
] as const;

export function Logo({ className = "h-12" }: { className?: string }) {
  return (
    <a href="/" aria-label="Subtasks.ai home" className="flex items-center gap-2.5">
      <img
        src="https://vibe.filesafe.space/1796739051909256960/attachments/1fba6cd2-a24c-4d2c-9b70-03fbc974220b.png"
        alt="Subtasks"
        className={`${className} w-auto object-contain dark:invert`}
      />
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-6">
      <Logo />

      {/* Taffy floating pill nav bar */}
      <nav
        aria-label="Main"
        className="hidden items-center gap-1 rounded-full border border-black/5 bg-white/70 px-4 py-2 shadow-[0_6px_20px_-8px_oklch(0.16_0.005_260_/_0.08),inset_0_1px_0_0_oklch(1_0_0_/_0.9)] backdrop-blur-md lg:flex"
      >
        {NAV.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className="rounded-full px-3.5 py-1 text-sm font-medium text-foreground/80 transition-colors hover:bg-black/5 hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <a
          href="https://portal.automationagency.com/"
          className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:inline"
        >
          Client login
        </a>
        <details className="group relative lg:hidden">
          <summary className="taffy-secondary cursor-pointer list-none px-4 py-2 text-sm [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 top-12 z-50 flex w-56 flex-col rounded-2xl border border-border bg-card p-2 shadow-lg">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://portal.automationagency.com/"
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted"
            >
              Client login
            </a>
          </div>
        </details>
        <a
          href={CALENDLY_URL}
          className="taffy-cta px-6 py-2.5 text-sm font-semibold tracking-tight shadow-md"
        >
          Book a call
        </a>
      </div>
    </header>
  );
}
