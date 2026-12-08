import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";

const NAV = [
  { label: "Automation Lab", href: `${SITE_ORIGIN}/automation-lab` },
  { label: "Business Manager", href: `${SITE_ORIGIN}/business-manager` },
  { label: "Workshop", href: `${SITE_ORIGIN}/workshop` },
  { label: "Pricing", href: `${SITE_ORIGIN}/pricing` },
  { label: "Customers", href: `${SITE_ORIGIN}/customers` },
  { label: "About", href: `${SITE_ORIGIN}/about` },
];

export function Logo() {
  return (
    <a href="/" aria-label="Automation Agency home" className="flex items-center gap-2">
      <svg viewBox="0 0 40 40" className="h-8 w-8 text-foreground" aria-hidden="true">
        <path d="M30 40V16a8 8 0 0 0-8-8h0v32z" fill="currentColor" />
        <circle cx="10" cy="28" r="8" fill="currentColor" />
        <circle cx="13" cy="10" r="5" fill="currentColor" />
      </svg>
      <span className="text-[15px] font-bold leading-[1.05] tracking-tight text-foreground">
        automation
        <br />
        agency
      </span>
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-6">
      <Logo />
      <nav
        aria-label="Main"
        className="hidden items-center gap-6 text-sm font-medium text-foreground lg:flex"
      >
        {NAV.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="transition-colors hover:text-muted-foreground"
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <a
          href="https://portal.automationagency.com/"
          className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:inline"
        >
          Client login
        </a>
        <details className="group relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 top-12 z-50 flex w-56 flex-col rounded-2xl border border-border bg-background p-2 shadow-lg">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted"
              >
                {item.label}
              </a>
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
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Book a call
        </a>
      </div>
    </header>
  );
}
