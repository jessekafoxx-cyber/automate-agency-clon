import { Link } from "@tanstack/react-router";
import { Scribble } from "./Scribble";

export function OffersSection() {
  return (
    <section id="ways" className="mx-auto max-w-[1200px] scroll-mt-8 px-6 py-24">
      <span className="pill-label mb-6 flex w-fit">Two ways to work with us</span>
      <h2 className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-foreground">
        Two ways to get it working.
        <span className="block">
          <span className="relative inline-block whitespace-nowrap font-serif font-normal italic text-sky">
            You choose
            <Scribble />
          </span>{" "}
          who runs it.
        </span>
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {/* Left card: AI Work Sprints */}
        <div className="flex flex-col rounded-[28px] bg-brand p-8 text-brand-foreground md:p-10">
          <div>
            <span className="inline-flex items-center rounded-full bg-background px-3.5 py-1 text-xs font-bold text-foreground shadow-xs">
              Done for you
            </span>
          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-wider opacity-90">
            We build it for you
          </p>
          <h3 className="mt-2 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.03em]">
            AI Work Sprints
          </h3>
          <p className="mt-6 leading-relaxed opacity-95">
            Bring us a project you want finished. That could be a service page for your agency, a
            batch of AI spokesperson videos, a customer onboarding flow, or a custom AI skill your
            team can use again.
          </p>
          <p className="mt-5 leading-relaxed opacity-95">
            <span className="font-bold">A good fit when you can say:</span> “Here’s what I need
            ready for launch.”
          </p>
          <div className="mt-auto pt-10">
            <Link
              to="/ai-work-sprints"
              className="inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              See AI Work Sprints
            </Link>
          </div>
        </div>

        {/* Right card: AI Operations Manager */}
        <div className="flex flex-col rounded-[28px] bg-ink p-8 text-primary-foreground md:p-10">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white/95 shadow-xs">
              Fractional COO &amp; Business Management
            </span>
          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-wider opacity-80">
            We run it for you
          </p>
          <h3 className="mt-2 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.03em]">
            AI Operations Manager
          </h3>
          <p className="mt-6 leading-relaxed opacity-90">
            Give an operator responsibility for an ongoing part of your business. They run the AI
            tools, manage production, review the output, and keep the work moving as your offers
            change.
          </p>
          <p className="mt-5 leading-relaxed opacity-90">
            <span className="font-bold">A good fit when you can say:</span> “I need someone to own
            this every week.”
          </p>
          <div className="mt-auto pt-10">
            <Link
              to="/ai-operations-manager"
              className="inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              See the AI Operations Manager
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
