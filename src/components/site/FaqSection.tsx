import { CALENDLY_URL } from "@/lib/site-content";

const FAQS = [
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
];

export function FaqSection() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-6 py-24">
        <span className="pill-label mb-6 flex w-fit">FAQ</span>
        <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
          A few details before you get started.
        </h2>
        <div className="mt-12 divide-y divide-border border-y border-border">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  className="text-2xl leading-none transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-ink px-8 py-16 text-primary-foreground md:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-peach opacity-50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-72 w-72 rounded-full bg-mint opacity-40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 top-10 -z-10 h-64 w-64 rounded-full bg-lilac opacity-30 blur-3xl"
          />
          <h2 className="max-w-2xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            What’s the first job you want AI to take on?
          </h2>
          <p className="mt-5 max-w-xl text-lg opacity-80">
            Bring the offer you’re getting ready to launch or the part of the business that still
            needs an owner.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a
              href="#ways"
              className="rounded-full bg-background px-7 py-3.5 font-semibold text-foreground transition-opacity hover:opacity-90"
            >
              Explore AI Work Sprints
            </a>
            <a href="#ways" className="font-semibold underline underline-offset-4">
              Explore the AI Operations Manager
            </a>
            <a href={CALENDLY_URL} className="font-semibold underline underline-offset-4">
              Book a call
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
