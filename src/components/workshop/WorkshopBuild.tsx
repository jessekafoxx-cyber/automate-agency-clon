import { BRAIN_ITEMS, HOW, LEVELS, WALK_AWAY } from "@/lib/workshop-content";
import { CARD, EYEBROW, H2, SECTION } from "./styles";

export function Brain() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>The fix</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>
        Every good team member starts with an onboarding pack. Your AI needs one too.
      </h2>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {[
          { who: "A new hire", how: "Gets onboarded before the real work", highlight: false },
          { who: "A freelancer", how: "Gets your brief and brand guide", highlight: false },
          { who: "Your AI", how: "Usually gets neither", highlight: true },
        ].map((r) => (
          <div
            key={r.who}
            className={`rounded-[24px] p-7 ${r.highlight ? "bg-brand text-brand-foreground" : "bg-cream text-foreground"}`}
          >
            <p className="text-xl font-bold">{r.who}</p>
            <p className="mt-2 opacity-90">{r.how}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Built-in memory is the "hope they remember" version. In the workshop you build the real
        onboarding pack: a folder of files, which I call your{" "}
        <span className="font-semibold text-foreground">AI Business Brain</span>.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="rounded-[28px] border-2 border-ink bg-background p-8">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="text-3xl">
              🧠
            </span>
            <p className="text-xl font-bold text-foreground">Brain</p>
          </div>
          <ul className="mt-6 divide-y divide-border">
            {BRAIN_ITEMS.map((b) => (
              <li key={b.name} className={`flex flex-col gap-1 py-4 ${b.done ? "" : "opacity-60"}`}>
                <span className="flex items-center gap-3 font-semibold text-foreground">
                  <span aria-hidden="true" className="text-brand">
                    {b.done ? "✓" : "+"}
                  </span>
                  {b.name}
                </span>
                <span className="pl-7 text-sm text-muted-foreground">→ {b.benefit}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            The workshop installs the first four. Add the rest as your business grows.
          </p>
        </div>

        <div className="grid gap-4">
          {[
            {
              title: "Complete and right",
              body: "Your real offers, customers and voice, so it stops guessing.",
            },
            {
              title: "Yours, in any AI",
              body: "Files on your own computer. Claude, ChatGPT or whatever arrives next month all work from the same Brain.",
            },
            {
              title: "Grows with your business",
              body: "Add an offer or a team member and every AI you use knows. Share it with your team.",
            },
          ].map((p) => (
            <div key={p.title} className="rounded-[24px] bg-cream p-7">
              <h3 className="flex items-center gap-3 text-xl font-bold text-foreground">
                <span aria-hidden="true" className="text-brand">
                  ✓
                </span>
                {p.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FirstJob() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>Its first job</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>A briefing every morning, before you ask.</h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Most AI briefings say much the same thing every day. Yours reads your Brain first, so it
        knows which email matters, which proposal has gone quiet and what to do about it.
      </p>

      <div className="mx-auto mt-12 max-w-[640px] rounded-[28px] border border-border bg-background p-7 md:p-9">
        <div className="flex items-center gap-4 border-b border-border pb-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-lg font-bold text-brand-foreground">
            A
          </span>
          <div>
            <p className="font-semibold text-foreground">Your assistant</p>
            <p className="text-sm text-muted-foreground">7:00 AM · Friday 15 January</p>
          </div>
        </div>
        <div className="mt-6 space-y-4 leading-relaxed text-foreground">
          <p className="text-lg font-bold">Good morning. Here's what matters today.</p>
          <p>
            <span className="font-semibold">Top priority:</span> Dana at Northwind asked for a
            revised quote. A draft reply is ready for you to approve.
          </p>
          <div>
            <p className="font-semibold">Today's calendar</p>
            <ul className="mt-2 list-disc space-y-1 pl-6 text-muted-foreground">
              <li>9am team stand-up, no prep needed</li>
              <li>11am call with a new lead, with their website and recent posts summarised</li>
              <li>2pm invoice follow-up for the March project</li>
            </ul>
          </div>
          <p>
            <span className="font-semibold">Gone quiet:</span> two proposals have had no reply for
            five days. A nudge is drafted for each.
          </p>
          <p>
            <span className="font-semibold">Recommended focus:</span> spend 20 minutes on Dana's
            quote first. The rest can wait until tomorrow.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Levels() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>The 5 levels of AI</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>Where you are now, and where you'll be in 3 hours.</h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Most owners are at Level 1. The workshop gets you properly to Level 3, with your first Level
        4 job running.
      </p>
      <ol className="mt-12 grid gap-4 md:grid-cols-2">
        {LEVELS.map((l) => {
          const active = l.tag === "The workshop installs you here";
          return (
            <li
              key={l.level}
              className={`rounded-[24px] p-7 ${active ? "bg-brand text-brand-foreground" : "border border-border bg-background text-foreground"}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`text-sm font-bold ${active ? "" : "text-muted-foreground"}`}>
                  {l.level}
                </span>
                {l.tag && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${active ? "bg-background/20" : "bg-cream text-foreground"}`}
                  >
                    {l.tag}
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-xl font-bold">{l.title}</h3>
              <p
                className={`mt-2 leading-relaxed ${active ? "opacity-90" : "text-muted-foreground"}`}
              >
                {l.body}
              </p>
            </li>
          );
        })}
      </ol>
      <p className="mt-10 text-lg font-semibold text-foreground">
        Most AI training teaches a better Level 1. This workshop gets you to Level 3 in three hours.
      </p>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>How it works</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>
        Start tonight. You set it up while I walk you through it.
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        This isn't a course to sit through. You get the files, and the recorded install walks you
        through them one step at a time. Pause, do the step, keep going. Stuck? Bring it to the live
        session.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {HOW.map((s, i) => (
          <div key={s.title} className={CARD}>
            <p className="text-sm font-bold text-muted-foreground">Step {i + 1}</p>
            <h3 className="mt-3 text-xl font-bold text-foreground">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        At the last two workshops, the person who rated their own AI experience lowest finished
        first.
      </p>
    </section>
  );
}

export function WalkAway() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>What you get</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>What you walk away with.</h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Six things, working in your business by the end of the session.
      </p>
      <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
        {WALK_AWAY.map((w, i) => (
          <li key={w.title} className="flex gap-6 border-t border-border pt-6">
            <span className="text-3xl font-extrabold leading-none text-brand">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-xl font-bold text-foreground">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{w.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
