import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { CALENDLY_URL } from "@/lib/site-content";
import { Scribble } from "./Scribble";

const DECISIONS = [
  {
    title: "Join the $97 workshop",
    body: "Spend a day with us building a real AI setup for one of your offers. You leave with a working draft and a clear picture of what an AI Work Sprint or AI Operations Manager would take on next.",
    cta: "Join the $97 workshop →",
    to: "/workshop" as const,
    featured: true,
  },
  {
    title: "Join our newsletter",
    body: "We send short notes on how we’re using AI to build sales pages, produce campaign content, and manage what happens after the launch. Read a few, then decide when you’re ready to hand off the work.",
    cta: "Join our newsletter →",
    href: CALENDLY_URL,
    featured: false,
  },
  {
    title: "See if it’s a fit",
    body: "Not sure which way to go? Book a call and tell us what you’re trying to finish or run. We’ll talk through what suits your business — a Sprint, ongoing management, or something else entirely.",
    cta: "Book a call →",
    href: CALENDLY_URL,
    featured: false,
  },
];

export function StorySection() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-6 py-24">
        <Reveal>
          <span className="pill-label mb-6 flex w-fit">About us</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
            We’ve been responsible for{" "}
            <span className="relative inline-block font-serif font-normal italic text-sky">
              what happens after
              <Scribble />
            </span>{" "}
            the campaign goes live.
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Subtasks.ai grew out of hands-on work in marketing and business operations. That
            experience shows up in the details of a build. Before a launch email goes out, we test
            the purchase from a phone. When someone buys, their sales reminders stop. When a
            prospect asks for something outside the offer, the right person sees the question.
          </p>
        </Reveal>
        <Reveal delay={220}>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            That’s what an AI operator owns: how the pieces work together once real customers start
            using them.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <Reveal>
          <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
            Not ready to go all in?{" "}
            <span className="font-serif font-normal italic text-sky">Consider these instead.</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {DECISIONS.map((d, i) => {
            const cls = `taffy-lift group flex flex-col rounded-3xl border p-8 ${
              d.featured
                ? "border-ink bg-ink text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-cream"
            }`;
            const inner = (
              <>
                <h3 className="text-xl font-bold">{d.title}</h3>
                <p
                  className={`mt-3 leading-relaxed ${d.featured ? "opacity-80" : "text-muted-foreground"}`}
                >
                  {d.body}
                </p>
                <span className="mt-auto pt-6 font-semibold underline underline-offset-4">
                  {d.cta}
                </span>
              </>
            );
            if ("to" in d) {
              return (
                <Reveal key={d.title} delay={120 + i * 90} className={cls}>
                  <Link to={d.to} className="flex h-full flex-col">
                    {inner}
                  </Link>
                </Reveal>
              );
            }
            return (
              <Reveal key={d.title} delay={120 + i * 90} className={cls}>
                <a href={d.href} className="flex h-full flex-col">
                  {inner}
                </a>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
