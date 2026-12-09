import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { CALENDLY_URL } from "@/lib/site-content";

const NAV = [
  { label: "AI Work Sprints", to: "/ai-work-sprints" },
  { label: "AI Operations Manager", to: "/ai-operations-manager" },
  { label: "AI Content Team", to: "/ai-content-team" },
  { label: "Workshop", to: "/workshop" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about" },
] as const;

export function Logo({ className = "h-25" }: { className?: string }) {
  return (
    <a href="/" aria-label="Subtasks.ai home" className="flex items-center gap-2.5">
      <img
        src="https://vibe.filesafe.space/1796739051909256960/attachments/1fba6cd2-a24c-4d2c-9b70-03fbc974220b.png"
        alt="Subtasks"
        className={`${className} w-auto object-contain transition-all duration-500 ease-out dark:invert`}
      />
    </a>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  // Dreelio-style sticky nav: transparent at the top, then a blurred floating
  // pill once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full px-4 md:px-6">
      <div
        className={`mx-auto flex items-center justify-between gap-6 transition-all duration-500 ease-out animate-in fade-in slide-in-from-top-3 ${
          scrolled
            ? "mt-3 max-w-[1120px] rounded-full border border-black/5 bg-background/70 px-5 py-2.5 shadow-[0_18px_40px_-18px_oklch(0.16_0.005_260_/_0.18),inset_0_1px_0_0_oklch(1_0_0_/_0.8)] backdrop-blur-xl"
            : "max-w-[1200px] border border-transparent px-2 py-6"
        }`}
      >
        <Logo className={scrolled ? "h-14" : "h-25"} />

        {/* Taffy floating pill nav bar */}
        <nav
          aria-label="Main"
          className={`hidden items-center gap-1 rounded-full px-4 py-2 transition-all duration-500 lg:flex ${
            scrolled
              ? "border border-transparent bg-transparent shadow-none"
              : "border border-black/5 bg-white/70 shadow-[0_6px_20px_-8px_oklch(0.16_0.005_260_/_0.08),inset_0_1px_0_0_oklch(1_0_0_/_0.9)] backdrop-blur-md"
          }`}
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
          <Link
            to="/portal"
            className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:inline"
          >
            Client login
          </Link>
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
              <Link
                to="/portal"
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted"
              >
                Client login
              </Link>
            </div>
          </details>
          <a
            href={CALENDLY_URL}
            className="taffy-cta px-6 py-2.5 text-sm font-semibold tracking-tight shadow-md"
          >
            Book a call
          </a>
        </div>
      </div>
    </header>
  );
}
