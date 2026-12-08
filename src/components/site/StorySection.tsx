import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";
import { Scribble } from "./Scribble";

const DECISIONS = [
  {
    title: "Figure out where AI fits",
    body: "In a Systems Planning Session, we trace one offer from first inquiry through delivery. You leave with a written Systems Brief showing what to build, what to automate, and who should own it.",
    cta: "Explore the planning session →",
    href: CALENDLY_URL,
    featured: true,
  },
  {
    title: "Reach more local customers",
    body: "Explore direct mail to reach nearby households, web design to bring in calls and quote requests, and marketing automation to follow up while you’re serving customers.",
    cta: "Visit Subtasks.ai for Local Businesses →",
    href: `${SITE_ORIGIN}/for/service-businesses`,
    featured: false,
  },
  {
    title: "Scope a project",
    body: "Bring the work you want finished and the date you need it. We’ll talk through what fits in a Sprint or where ongoing management makes sense.",
    cta: "Book a project call →",
    href: CALENDLY_URL,
    featured: false,
  },
];

export function StorySection() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-6 py-24">
        <h2 className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
          We’ve been responsible for{" "}
          <span className="relative inline-block">
            what happens after
            <Scribble />
          </span>{" "}
          the campaign goes live.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Automation Agency grew out of hands-on work in marketing and business operations. That
          experience shows up in the details of a build. Before a launch email goes out, we test the
          purchase from a phone. When someone buys, their sales reminders stop. When a prospect asks
          for something outside the offer, the right person sees the question.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          That’s what an AI operator owns: how the pieces work together once real customers start
          using them.
        </p>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
          Start with the decision in front of you.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {DECISIONS.map((d) => (
            <a
              key={d.title}
              href={d.href}
              className={`group flex flex-col rounded-3xl border p-8 transition-transform hover:-translate-y-1 ${
                d.featured
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-background text-foreground"
              }`}
            >
              <h3 className="text-xl font-bold">{d.title}</h3>
              <p
                className={`mt-3 leading-relaxed ${d.featured ? "opacity-95" : "text-muted-foreground"}`}
              >
                {d.body}
              </p>
              <span className="mt-auto pt-6 font-semibold underline underline-offset-4">
                {d.cta}
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
