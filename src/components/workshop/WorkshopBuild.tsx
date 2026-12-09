import { AREAS, JOB_ROLES, WALK_AWAY } from "@/lib/workshop-content";
import { CARD, EYEBROW, H2, SECTION } from "./styles";

export function Areas() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>Where AI fits</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>
        Discover where AI can take over the work in your business.
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        We'll look at the three areas that determine how you acquire customers, make sales, and
        deliver what you've sold.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {AREAS.map((a, i) => (
          <div
            key={a.title}
            className={`${CARD} taffy-lift ${
              i === 0 ? "bg-mint/40" : i === 1 ? "bg-peach/40" : "bg-lilac/40"
            }`}
          >
            <h3 className="text-2xl font-extrabold text-foreground">{a.title}</h3>
            <p className="mt-2 text-base font-semibold text-foreground">{a.question}</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{a.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HireClaude() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>Hire Claude</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>Hire Claude for its first job.</h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Before you leave, you'll set up Claude to handle at least one part of the process you mapped
        during the workshop.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {JOB_ROLES.map((r) => (
          <div key={r.name} className="rounded-[20px] border border-border bg-card p-6 taffy-lift">
            <h3 className="text-lg font-bold text-foreground">{r.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        You'll choose the job that makes the most sense for your business and set it up using our
        frameworks.
      </p>
    </section>
  );
}

export function WalkAway() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>What you get</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>
        Walk away with a plan you can actually put to work.
      </h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        By the end of the workshop, you'll have:
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {WALK_AWAY.map((w, i) => (
          <div
            key={w}
            className="flex items-start gap-4 rounded-[20px] border border-border bg-card p-6 taffy-lift"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-bold text-background">
              {i + 1}
            </span>
            <p className="leading-relaxed text-foreground">{w}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
