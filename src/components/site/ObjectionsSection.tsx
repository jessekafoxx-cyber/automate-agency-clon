import { Reveal } from "./Reveal";

const QUOTES = [
  "“I’m ready to launch my agency. I need something I can actually send a prospect.”",
  "“The product is finished. The sales page is still in a Google Doc.”",
  "“I need new videos to promote this offer. I don’t want to film every week.”",
  "“I can get AI to write a decent draft. I’m still the one turning it into a campaign.”",
  "“We’re getting leads. I need someone to own what happens after that.”",
];

const TONE = [
  "bg-mint text-foreground",
  "bg-ink text-primary-foreground",
  "bg-peach text-foreground",
  "bg-lilac text-foreground",
  "bg-card border border-border text-foreground",
];

export function ObjectionsSection() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal>
          <span className="pill-label mb-6 flex w-fit">Why it stalls</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
            You know what needs to happen.{" "}
            <span className="font-serif font-normal italic text-sky">It’s still on your list.</span>
          </h2>
        </Reveal>
        <ul className="mt-12 flex flex-wrap gap-4">
          {QUOTES.map((q, i) => (
            <Reveal
              as="li"
              key={q}
              delay={120 + i * 70}
              className={`taffy-lift max-w-md rounded-3xl p-7 text-lg font-semibold leading-snug ${TONE[i % TONE.length]}`}
            >
              {q}
            </Reveal>
          ))}
        </ul>
        <Reveal delay={200}>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            An AI Work Sprint gives a project a finish line. An AI Operations Manager takes
            responsibility for the work that keeps coming back.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
