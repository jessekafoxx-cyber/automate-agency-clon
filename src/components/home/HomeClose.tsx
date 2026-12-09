import { Link } from "@tanstack/react-router";
import { CALENDLY_URL } from "@/lib/site-content";

const FAQ = [
  {
    q: "Do I need to know which AI tools I want?",
    a: "Start with the outcome. “I want to send a prospect one link where they can see my work and book” gives us enough to start scoping the project.",
  },
  {
    q: "Can I hire you for just one page, video batch, or automation?",
    a: "Yes. That’s what AI Work Sprints are for. We agree on the deliverable, price, and timeline before the work starts.",
  },
  {
    q: "Can my team use what you build again?",
    a: "Yes. When the project includes a reusable skill or setup, we walk your team through running it with the next offer, recording, or group of customers.",
  },
  {
    q: "What does an AI Operations Manager handle after launch?",
    a: "They own the recurring work we agree on. For a product business, that might mean producing fresh creative, updating follow-up emails, and reporting on sales each week.",
  },
  {
    q: "Can you work with the systems I already use?",
    a: "We review your website, CRM, calendar, email, and checkout tools during scoping so you know what we can use and which connections the project needs.",
  },
  {
    q: "What’s the first job you want AI to take on?",
    a: "Bring the offer you’re getting ready to launch or the part of the business that still needs an owner.",
  },
];

export function HomeFaq() {
  return (
    <section className="bg-ink font-body text-cream">
      <div className="mx-auto grid max-w-[1280px] gap-16 px-6 py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/55">
            Questions
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.95] tracking-[-0.02em]">
            A few details <em className="text-lime">before you get started.</em>
          </h2>
        </div>
        <div>
          {FAQ.map((f) => (
            <details key={f.q} className="group border-t border-cream/10 py-6 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-2xl leading-snug [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="text-3xl leading-none text-lime transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-cream/65">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeCta() {
  return (
    <section className="bg-cream px-6 py-24 font-body text-ink">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-brand px-8 py-20 text-brand-foreground md:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 80% at 100% 0%, color-mix(in oklab, var(--ink) 25%, transparent) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-3xl">
          <h2 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.02em]">
            Give your first AI agent <em>a job.</em>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-90">
            Start with the work you’d hand to a capable team member tomorrow. We’ll help you decide
            what the agent can own, where a person belongs, and who should run it.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={CALENDLY_URL}
              className="rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-cream transition-opacity hover:opacity-90"
            >
              Book a call
            </a>
            <a
              href="#offers"
              className="rounded-full border border-current/30 px-6 py-3.5 text-[15px] font-semibold transition-colors hover:bg-ink/10"
            >
              Compare the two ways to work with us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeFooter() {
  return (
    <footer className="bg-ink font-body text-cream">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-20 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 text-lg font-semibold">
            <span className="h-2.5 w-2.5 rounded-full bg-lime" aria-hidden="true" />
            Automation Agency
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            AI Work Sprints and AI Operations Manager for teams that want AI to carry real work.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/50">
            Work with us
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/ai-work-sprints" className="hover:text-lime">
                AI Work Sprints
              </Link>
            </li>
            <li>
              <Link to="/ai-operations-manager" className="hover:text-lime">
                AI Operations Manager
              </Link>
            </li>
            <li>
              <Link to="/workshop" className="hover:text-lime">
                Workshop
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/50">
            For local businesses
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/80">
            <li>Direct Mail</li>
            <li>Web Design</li>
            <li>Marketing Automation</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/50">
            Company
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/customers" className="hover:text-lime">
                Client Work
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-lime">
                About
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-lime">
                Pricing
              </Link>
            </li>
            <li>
              <a href={CALENDLY_URL} className="hover:text-lime">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="mx-auto max-w-[1280px] px-6 py-6 text-xs text-cream/50">
          © 2026 Automation Agency. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
