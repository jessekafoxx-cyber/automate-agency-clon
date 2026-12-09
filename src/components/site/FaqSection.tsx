import { CALENDLY_URL } from "@/lib/site-content";
import { Reveal } from "./Reveal";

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
        <Reveal>
          <span className="pill-label mb-6 flex w-fit">FAQ</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
            A few details before you get started.
          </h2>
        </Reveal>
        <div className="mt-12 divide-y divide-border border-y border-border">
          {FAQS.map((f, i) => (
            <Reveal as="div" key={f.q} delay={120 + i * 70}>
              <details className="group py-5">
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
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <Reveal>
          {/* Taffy pastel audit-hero style banner with soft rainbow gradient & floating glass card */}
          <div className="relative isolate overflow-hidden rounded-[36px] border border-white/80 bg-gradient-to-br from-[oklch(0.95_0.05_165_/_0.85)] via-[oklch(0.97_0.035_280_/_0.75)] to-[oklch(0.95_0.05_55_/_0.85)] p-8 shadow-[0_24px_60px_-24px_oklch(0.16_0.005_260_/_0.15)] backdrop-blur-xl md:p-14 lg:p-16">
            {/* Ambient glow blurs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 -z-10 h-72 w-72 rounded-full bg-mint opacity-70 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 right-10 -z-10 h-80 w-80 rounded-full bg-peach opacity-70 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-lilac opacity-60 blur-3xl"
            />

            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left side: Heading & proof points */}
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/85 px-3.5 py-1 text-xs font-semibold text-foreground/80 shadow-xs backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Ready to hand off the work?
                </span>

                <h2 className="mt-5 text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-foreground">
                  What’s the first job you want{" "}
                  <span className="font-serif font-normal italic text-sky">AI to take on?</span>
                </h2>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg">
                  Bring the offer you’re getting ready to launch or the part of the business that
                  still needs an owner. We’ll show you what finished looks like.
                </p>

                <div className="mt-7 space-y-2.5">
                  <div className="flex items-center gap-3 text-sm font-medium text-foreground/85">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
                      ✓
                    </span>
                    Scope and pricing agreed before work begins
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium text-foreground/85">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
                      ✓
                    </span>
                    Finished setup tested with real customer scenarios
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium text-foreground/85">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
                      ✓
                    </span>
                    Run it with your team or have an operator manage it weekly
                  </div>
                </div>
              </div>

              {/* Right side: Frosted white floating card styled like Taffy audit card */}
              <div className="lg:col-span-5">
                <div className="relative rounded-[28px] border border-white/90 bg-white/90 p-7 shadow-[0_20px_45px_-15px_oklch(0.16_0.005_260_/_0.15)] backdrop-blur-md sm:p-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      Get started today
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Free call · 30m
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    Pick a sprint project or talk through weekly AI operations management.
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={CALENDLY_URL}
                      className="taffy-cta w-full py-3.5 text-center text-sm font-semibold tracking-tight shadow-md"
                    >
                      Book a project call
                    </a>
                    <a
                      href="#ways"
                      className="taffy-secondary w-full py-3 text-center text-xs font-semibold tracking-tight"
                    >
                      Compare the two ways to work with us
                    </a>
                  </div>

                  <p className="mt-4 text-center text-[11px] text-muted-foreground">
                    No pitch deck. Just scope, timing, and who should run it.
                  </p>

                  <div className="mt-5 border-t border-border pt-4 text-center">
                    <span className="font-serif text-xs italic text-muted-foreground">
                      ⚡ Typical project kickoff within 5 business days
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
