import { useState } from "react";
import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";
import { Logo } from "./SiteHeader";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <footer className="relative mx-auto max-w-[1240px] px-6 pb-20 pt-10">
      {/* Huge subtle watermark behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 select-none text-center font-bold tracking-tight text-foreground/[0.035]"
        style={{
          fontSize: "clamp(8rem, 22vw, 18rem)",
          lineHeight: 0.8,
          fontFamily: "Inter, sans-serif",
          letterSpacing: "-0.05em",
        }}
      >
        Subtasks
      </div>

      {/* Main frosted floating footer card (Taffy style) */}
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/70 p-8 shadow-[0_30px_80px_-20px_oklch(0.16_0.005_260/0.12),inset_0_1px_0_0_oklch(1_0_0/0.9)] backdrop-blur-2xl md:p-14">
        {/* Soft pastel ambient glow inside card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-peach/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-mint/40 blur-3xl"
        />

        {/* Top section: Newsletter on the left, Link columns on the right */}
        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left newsletter column */}
          <div className="lg:col-span-6 xl:col-span-5">
            <h3 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Systems notes,{" "}
              <span className="font-serif italic font-normal text-foreground/90">every Monday</span>
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              One short email with the frameworks, AI prompts, and operating setups we're using
              inside real client businesses this week.
            </p>

            <form onSubmit={handleSubscribe} className="mt-7">
              {subscribed ? (
                <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-800">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  You're in! Check your inbox on Monday morning.
                </div>
              ) : (
                <div className="relative flex max-w-md items-center">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-full border border-black/10 bg-white px-5 py-3.5 pr-36 text-sm text-foreground shadow-inner placeholder:text-muted-foreground focus:border-black/30 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="taffy-cta absolute right-1.5 top-1.5 bottom-1.5 px-6 text-sm"
                  >
                    Subscribe
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Right link columns: Work with us, Company, Clients */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7 xl:col-span-6 xl:col-start-7">
            {/* Column 1: Work with us */}
            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground">
                Work with us
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`${SITE_ORIGIN}/ai-work-sprints`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    AI Work Sprints
                  </a>
                </li>
                <li>
                  <a
                    href={`${SITE_ORIGIN}/ai-operations-manager`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    AI Operations Manager
                  </a>
                </li>
                <li>
                  <a
                    href={`${SITE_ORIGIN}/workshop`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    $97 Workshop
                  </a>
                </li>
                <li>
                  <a
                    href={`${SITE_ORIGIN}/pricing`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Company */}
            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground">
                Company
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`${SITE_ORIGIN}/about`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href={`${SITE_ORIGIN}/#results`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Results
                  </a>
                </li>
                <li>
                  <a
                    href={`${SITE_ORIGIN}/#frameworks`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Frameworks
                  </a>
                </li>
                <li>
                  <a
                    href={CALENDLY_URL}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Book a call
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Clients */}
            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-foreground">
                Clients
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href={CALENDLY_URL}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Sprint planning
                  </a>
                </li>
                <li>
                  <a
                    href="https://portal.automationagency.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Client portal
                  </a>
                </li>
                <li>
                  <a
                    href={`${SITE_ORIGIN}/pricing`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Plans & sprints
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="relative mt-12 mb-8 border-t border-black/[0.07]" />

        {/* Bottom bar: Logo on left, copyright middle, privacy/terms/socials on right */}
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-6">
            <Logo className="h-14" />
          </div>

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Subtasks.ai. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <a href={`${SITE_ORIGIN}/privacy`} className="transition-colors hover:text-foreground">
              Privacy
            </a>
            <span>·</span>
            <a href={`${SITE_ORIGIN}/terms`} className="transition-colors hover:text-foreground">
              Terms
            </a>
            <span>·</span>
            <a
              href={`${SITE_ORIGIN}/fair-usage`}
              className="transition-colors hover:text-foreground"
            >
              Cookies
            </a>

            {/* Social pills */}
            <div className="ml-2 flex items-center gap-2">
              <a
                href="https://www.youtube.com/@carltaylor"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/80 text-foreground transition-colors hover:bg-white hover:text-black"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/80 text-foreground transition-colors hover:bg-white hover:text-black"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
                </svg>
              </a>
            </div>
          </div>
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
