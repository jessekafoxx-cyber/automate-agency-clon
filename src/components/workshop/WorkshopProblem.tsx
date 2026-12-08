import { FAMILIAR, MISSING } from "@/lib/workshop-content";
import { EYEBROW, H2, SECTION } from "./styles";

export function Familiar() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>Sound familiar?</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>
        AI has been fun. It just hasn't changed your business yet.
      </h2>
      <ul className="mt-10 space-y-4">
        {FAMILIAR.map((line) => (
          <li key={line} className="flex gap-3 text-lg leading-relaxed text-foreground">
            <span aria-hidden="true" className="mt-3 h-2 w-2 shrink-0 rounded-full bg-brand" />
            {line}
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-2xl text-xl font-semibold leading-snug text-foreground">
        You want that for your business, and you'd rather be first in your circle to have it than
        the one catching up.
      </p>
    </section>
  );
}

export function NotYou() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>Generic answers from AI?</p>
      <h2 className={`${H2} mt-4`}>It was never you.</h2>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
        You ask for something real. It comes back close, but not something you'd send. So you fix
        it, or do it yourself.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-center rounded-[28px] bg-ink p-10 text-primary-foreground">
          <p className="text-[clamp(4rem,8vw,6rem)] font-extrabold leading-none tracking-[-0.03em]">
            78%
          </p>
          <p className="mt-5 text-lg leading-relaxed opacity-90">
            of small business owners don't fully trust AI to handle even low-level tasks without
            oversight.
          </p>
          <p className="mt-4 text-sm opacity-70">
            Bluevine survey of 942 small business owners, 2026
          </p>
        </div>
        <div className="rounded-[28px] bg-cream p-10">
          <p className="text-2xl font-bold text-foreground">The problem is the setup.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Memory features pick up fragments of your chats. That isn't training. Nobody has trained
            your AI on:
          </p>
          <ul className="mt-6 space-y-3">
            {MISSING.map((m) => (
              <li key={m} className="flex items-center gap-3 font-semibold text-foreground">
                <span aria-hidden="true" className="text-muted-foreground">
                  ✕
                </span>
                {m}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-semibold text-foreground">So it guesses, and you fix.</p>
        </div>
      </div>
    </section>
  );
}

export function WhyNow() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24">
      <div className="rounded-[32px] bg-ink px-8 py-16 text-primary-foreground md:px-16">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] opacity-70">Why now</p>
        <h2 className="mt-4 max-w-3xl text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em]">
          AI is an accelerant. It rewards whoever sets it up properly first.
        </h2>
        <div className="mt-10 grid gap-6 text-lg leading-relaxed opacity-90 md:grid-cols-3">
          <p>
            The owners saying AI changed everything set it up to do real jobs in their business.
          </p>
          <p>Every month, theirs does a little more. The gap gets wider.</p>
          <p>Nobody in your circle has done it yet? You can be the first.</p>
        </div>
      </div>
    </section>
  );
}

export function SameJob() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>Same AI, same job</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>
        The job: follow up with the prospect who said they need to think about it.
      </h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] border border-border bg-background p-8">
          <p className="text-sm font-bold uppercase tracking-[0.1em] text-muted-foreground">
            An assistant: what you have to rewrite
          </p>
          <p className="mt-6 rounded-2xl bg-cream p-6 leading-relaxed text-foreground">
            "Hi, thanks for your time. Just following up on our chat. Let me know if you have any
            questions. Best regards."
          </p>
          <p className="mt-4 text-sm text-muted-foreground">Generic. Could be any business.</p>
        </div>
        <div className="rounded-[28px] bg-brand p-8 text-brand-foreground">
          <p className="text-sm font-bold uppercase tracking-[0.1em] opacity-90">
            A team member: what you can send
          </p>
          <p className="mt-6 rounded-2xl bg-background/15 p-6 leading-relaxed">
            "Hi Sarah, good talking today. You mentioned the Q3 restructure makes this a tough
            quarter to start. That's fair. I'll send the two-page checklist we use with teams in the
            same spot, so you have it when the timing suits. No rush."
          </p>
          <p className="mt-4 text-sm opacity-90">In your voice. About their situation.</p>
        </div>
      </div>
    </section>
  );
}
