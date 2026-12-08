import { Scribble } from "./Scribble";

const STEPS = [
  {
    n: 1,
    title: "Train it",
    body: "On your offers, your customers and how you talk. So the work sounds like you.",
  },
  {
    n: 2,
    title: "Connect it",
    body: "To your email, your calendar and the tools you already use.",
  },
  {
    n: 3,
    title: "Put it to work",
    body: "One AI employee at a time. You run them with us beside you, or a person on our team runs them for you.",
  },
];

export function HowSection() {
  return (
    <section id="how" className="mx-auto max-w-[1200px] px-6 py-24">
      <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
        How it works.
      </h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        AI can do this work now. The hard part is setting it up so it knows your business and you
        can trust what comes back. That part is our job.
      </p>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {STEPS.map((s) => (
          <div key={s.n} className="rounded-3xl border border-border bg-background p-7">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-foreground">
              {s.n}
            </span>
            <h3 className="mt-6 text-xl font-bold text-foreground">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WaysHeading() {
  return (
    <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
      Two ways to get it working.{" "}
      <span className="relative inline-block">
        You choose
        <Scribble />
      </span>{" "}
      who runs it.
    </h2>
  );
}
