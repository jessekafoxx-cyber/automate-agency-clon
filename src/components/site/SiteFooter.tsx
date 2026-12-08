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
    heading: "What we work on",
    links: [
      { label: "Video editing", href: `${SITE_ORIGIN}/capabilities/video-editing` },
      { label: "Graphic design", href: `${SITE_ORIGIN}/capabilities/graphic-design` },
      { label: "Copywriting", href: `${SITE_ORIGIN}/capabilities/copywriting` },
      { label: "Marketing automation", href: `${SITE_ORIGIN}/capabilities/marketing-automation` },
      { label: "Websites", href: `${SITE_ORIGIN}/capabilities/website-development` },
      { label: "Social media", href: `${SITE_ORIGIN}/capabilities/social-media` },
      { label: "All capabilities", href: `${SITE_ORIGIN}/capabilities` },
    ],
  },
  {
    heading: "Who we help",
    links: [
      { label: "Coaches", href: `${SITE_ORIGIN}/for/coaches` },
      { label: "Agencies", href: `${SITE_ORIGIN}/for/agencies` },
      { label: "Service businesses", href: `${SITE_ORIGIN}/for/service-businesses` },
      { label: "Trades", href: `${SITE_ORIGIN}/for/trades` },
      { label: "Health practitioners", href: `${SITE_ORIGIN}/for/health-practitioners` },
      { label: "All industries", href: `${SITE_ORIGIN}/for` },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: `${SITE_ORIGIN}/about` },
      { label: "Customers", href: `${SITE_ORIGIN}/customers` },
      { label: "AutomateOS", href: `${SITE_ORIGIN}/automate-os` },
      { label: "Partner program", href: `${SITE_ORIGIN}/affiliate` },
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
  {
    heading: "Compare",
    links: [
      { label: "All comparisons", href: `${SITE_ORIGIN}/compare` },
      { label: "vs ChatGPT", href: `${SITE_ORIGIN}/compare/chatgpt` },
      { label: "vs Viktor", href: `${SITE_ORIGIN}/compare/viktor` },
      { label: "vs a virtual assistant", href: `${SITE_ORIGIN}/compare/virtual-assistant` },
      { label: "vs an online business manager", href: `${SITE_ORIGIN}/compare/obm` },
      { label: "Tools we work with", href: `${SITE_ORIGIN}/supported-platforms` },
      { label: "ActiveCampaign", href: `${SITE_ORIGIN}/platforms/activecampaign` },
      { label: "Work with Carl privately", href: "https://carltaylor.com.au/" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-[1200px] px-6 pb-12 pt-8">
      <div className="border-t border-border pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-7">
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
          <Logo />
          <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
            Automation Agency is an AI and marketing automation agency for small businesses, founded
            in 2014 by Carl Taylor. Sydney, Australia.{" "}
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
      <a
        href="#ways"
        className="rounded-full bg-brand px-4 py-1.5 font-semibold text-brand-foreground"
      >
        See them
      </a>
    </div>
  );
}
