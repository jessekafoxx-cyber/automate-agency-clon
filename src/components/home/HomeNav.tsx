import { Link } from "@tanstack/react-router";
import { CALENDLY_URL } from "@/lib/site-content";

const LINKS = [
  { to: "/ai-work-sprints", label: "AI Work Sprints" },
  { to: "/ai-operations-manager", label: "AI Operations Manager" },
  { to: "/workshop", label: "Workshop" },
  { to: "/customers", label: "Customers" },
  { to: "/about", label: "About" },
] as const;

export function HomeNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 font-body">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight text-cream"
        >
          <span
            className="h-2.5 w-2.5 rounded-full bg-lime ring-4 ring-lime/25"
            aria-hidden="true"
          />
          Automation Agency
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-cream/70 lg:flex">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="transition-colors hover:text-cream">
              {l.label}
            </Link>
          ))}
        </nav>
        <a
          href={CALENDLY_URL}
          className="rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
        >
          Book a call
        </a>
      </div>
    </header>
  );
}
