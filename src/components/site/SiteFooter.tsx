import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";
import { Logo } from "./SiteHeader";

type Col = { heading: string; links: { label: string; href: string }[] };

const COLUMNS: Col[] = [
  {
    heading: "Work with us",
    links: [
      { label: "AI Work Sprints", href: `${SITE_ORIGIN}/ai-work-sprints` },
      { label: "AI Operations Manager", href: `${SITE_ORIGIN}/ai-operations-manager` },
      { label: "Pricing", href: `${SITE_ORIGIN}/pricing` },
      { label: "Book a call", href: CALENDLY_URL },
    ],
  },
  {
    heading: "Start small",
    links: [
      { label: "The $97 USD workshop", href: `${SITE_ORIGIN}/workshop` },
      { label: "YouTube", href: "https://www.youtube.com/@carltaylor" },
      { label: "Blog", href: `${SITE_ORIGIN}/blog` },
      { label: "Free tools", href: `${SITE_ORIGIN}/tools` },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: `${SITE_ORIGIN}/about` },
      { label: "Contact", href: `${SITE_ORIGIN}/contact` },
    ],
  },
  {
    heading: "Clients",
    links: [
      { label: "Client login", href: "https://portal.automationagency.com/" },
      { label: "Existing plans", href: `${SITE_ORIGIN}/plans` },
      { label: "Fair usage", href: `${SITE_ORIGIN}/fair-usage` },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-[1200px] px-6 pb-12 pt-8">
      <div className="border-t border-border pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-4 text-sm font-bold text-foreground">{col.heading}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <Logo className="h-23" />
          <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
            Subtasks is an AI operations and systems agency, helping growing businesses put AI
            agents and automated workflows to work.{" "}
            <a
              href={`${SITE_ORIGIN}/privacy`}
              className="underline underline-offset-2 hover:text-foreground"
            >
              Privacy
            </a>{" "}
            ·{" "}
            <a
              href={`${SITE_ORIGIN}/terms-of-service`}
              className="underline underline-offset-2 hover:text-foreground"
            >
              Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function StickyBar() {
  return (
    <div className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-4 rounded-full bg-ink px-5 py-3 text-sm text-primary-foreground shadow-xl">
      <span className="font-medium">Two ways to work with us</span>
      <a href="#ways" className="taffy-cta rounded-full px-4 py-1.5 font-semibold">
        See them
      </a>
    </div>
  );
}
