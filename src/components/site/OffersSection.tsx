import { CALENDLY_URL } from "@/lib/site-content";

export function OffersSection() {
  return (
    <section id="ways" className="mx-auto max-w-[1200px] scroll-mt-8 px-6 py-24">
      <h2 className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
        We build it for you. Or we run it for you.
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="flex flex-col rounded-[28px] border border-border bg-background p-9 text-foreground">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            We build it for you
          </p>
          <h3 className="mt-3 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.03em]">
            AI Work Sprints
          </h3>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Bring us a project you want finished. That could be a service page for your agency, a
            batch of AI spokesperson videos, a customer onboarding flow, or a custom AI skill your
            team can use again.
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            <span className="font-bold text-foreground">A good fit when you can say:</span> “Here’s
            what I need ready for launch.”
          </p>
          <div className="mt-auto pt-10">
            <a
              href={CALENDLY_URL}
              className="inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              Scope a Sprint
            </a>
          </div>
        </div>

        <div className="flex flex-col rounded-[28px] bg-ink p-9 text-primary-foreground">
          <p className="text-sm font-semibold uppercase tracking-wider opacity-80">
            We run it for you
          </p>
          <h3 className="mt-3 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.03em]">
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
            <a
              href={CALENDLY_URL}
              className="inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              Talk about an Operations Manager
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
