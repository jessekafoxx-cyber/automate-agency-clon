import { CALENDLY_URL, IMG, SITE_ORIGIN } from "@/lib/site-content";
import { Scribble } from "./Scribble";

const NEXT = [
  {
    title: "Do the $97 USD workshop",
    body: "Hire your first AI employee in 3 hours. By video, with the option to join a live session.",
    href: `${SITE_ORIGIN}/workshop`,
    featured: true,
  },
  {
    title: "Watch on YouTube",
    body: "See Carl set these things up, step by step, before you spend anything.",
    href: "https://www.youtube.com/@carltaylor",
    featured: false,
  },
  {
    title: "Book a call",
    body: "Tell us what you want off your plate. We'll tell you which way suits you.",
    href: CALENDLY_URL,
    featured: false,
  },
];

export function StorySection() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-6 py-24">
        <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
          We did this work{" "}
          <span className="relative inline-block">
            by hand
            <Scribble />
          </span>{" "}
          first.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Automation Agency is an AI and marketing automation agency for small businesses. We
          started in 2014, doing marketing and tech tasks by hand for owners who had no time for
          them. So we know what good looks like, and where AI needs a person watching.
        </p>

        <div className="mt-12 grid gap-8 border-b border-border pb-14 sm:grid-cols-3">
          <div>
            <p className="text-5xl font-extrabold tracking-tight text-foreground md:text-6xl">
              2014
            </p>
            <p className="mt-2 text-muted-foreground">The year we started.</p>
          </div>
          <div>
            <p className="text-5xl font-extrabold tracking-tight text-foreground md:text-6xl">
              750,000+
            </p>
            <p className="mt-2 text-muted-foreground">Tasks done.</p>
          </div>
          <div>
            <p className="text-5xl font-extrabold tracking-tight text-foreground md:text-6xl">
              1,000+
            </p>
            <p className="mt-2 text-muted-foreground">Businesses served.</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-8 md:flex-row md:items-start">
          <img
            src={IMG.carl}
            alt="Carl Taylor"
            loading="lazy"
            className="h-28 w-28 shrink-0 rounded-2xl object-cover"
          />
          <div className="max-w-2xl">
            <blockquote className="text-2xl font-semibold leading-snug tracking-[-0.01em] text-foreground md:text-3xl">
              &ldquo;We help business owners stay on top of the AI shift, without having to figure
              it all out on their own.&rdquo;
            </blockquote>
            <p className="mt-4 text-muted-foreground">
              Carl Taylor, founder. 25 years in business.
            </p>
            <div className="mt-5 flex flex-wrap gap-5 font-semibold text-foreground">
              <a href={`${SITE_ORIGIN}/about`} className="underline underline-offset-4">
                Read our story
              </a>
              <a
                href="https://www.youtube.com/@carltaylor"
                className="underline underline-offset-4"
              >
                Watch Carl on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
          Not ready to pick? Start here.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {NEXT.map((n) => (
            <a
              key={n.title}
              href={n.href}
              className={`group rounded-3xl border p-8 transition-transform hover:-translate-y-1 ${
                n.featured
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-background text-foreground"
              }`}
            >
              <h3 className="text-xl font-bold">{n.title}</h3>
              <p
                className={`mt-3 leading-relaxed ${n.featured ? "opacity-95" : "text-muted-foreground"}`}
              >
                {n.body}
              </p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
