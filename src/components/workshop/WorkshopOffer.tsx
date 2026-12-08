import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";
import {
  AFTER_BOOKING,
  BONUSES,
  FAQS,
  FIT_NO,
  FIT_YES,
  INCLUDED,
  STATS,
  BUY_ANCHOR,
} from "@/lib/workshop-content";
import { CARD, EYEBROW, H2, SECTION } from "./styles";

export function Owner() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>Who's running this</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>Carl Taylor, founder of Automation Agency.</h2>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.value} className="rounded-[24px] bg-cream p-7">
            <p className="text-3xl font-extrabold tracking-[-0.02em] text-foreground">{s.value}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
        <p>
          For twelve years, my team of more than 40 people did marketing and tech work for over
          1,340 business owners. My best team lead was never as good as I am. By my own rough
          estimate she reached about 70% of my standard, and that gap was work I didn't have to do.
        </p>
        <p>
          Today AI does almost everything that team did, and some things they never did. My videos
          are edited by AI, my ads are run by AI, and my websites are built and managed by AI. I
          hold it to the same standard I held my team: good enough to hand real work to.
        </p>
      </div>
    </section>
  );
}

export function Fit() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>Fit</p>
      <h2 className={`${H2} mt-4`}>Is this workshop for you?</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] border-2 border-ink p-9">
          <h3 className="text-2xl font-bold text-foreground">This is for you if</h3>
          <ul className="mt-6 space-y-4">
            {FIT_YES.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-foreground">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col rounded-[28px] bg-cream p-9">
          <h3 className="text-2xl font-bold text-foreground">This is not for you if</h3>
          <ul className="mt-6 space-y-4">
            {FIT_NO.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-foreground">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-3 pt-8 text-foreground">
            <p>
              Already building with advanced AI systems? You're welcome to join, but the{" "}
              <a href="/automation-lab" className="font-semibold underline underline-offset-4">
                Automation Lab
              </a>{" "}
              is probably the better fit.
            </p>
            <p>
              Want your AI team installed for you instead?{" "}
              <a href={CALENDLY_URL} className="font-semibold underline underline-offset-4">
                Book a call
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="register" className={`${SECTION} scroll-mt-24`}>
      <p className={EYEBROW}>Your spot</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>
        Get your first (or next) AI employee on the job, starting today.
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        If you've been telling yourself you'll get AI set up properly soon, this is the soon. Three
        hours, with me walking you through it, whenever suits you.
      </p>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {[
          {
            label: "Hiring someone to do it",
            price: "More than $97 USD a morning",
            note: "Before super, leave or training",
          },
          {
            label: "Our team installing it for you",
            price: "Priced on request",
            note: "One to one, more than one capability",
          },
          {
            label: "What you already spend",
            price: "Every month",
            note: "Your ChatGPT or Claude plan, plus courses",
          },
        ].map((c) => (
          <div key={c.label} className="rounded-[24px] border border-border bg-background p-7">
            <p className="font-bold text-foreground">{c.label}</p>
            <p className="mt-3 text-lg font-semibold text-muted-foreground">{c.price}</p>
            <p className="mt-2 text-sm text-muted-foreground">{c.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col rounded-[28px] bg-ink p-9 text-primary-foreground">
          <span className="w-fit rounded-full bg-background/15 px-3.5 py-1.5 text-xs font-semibold">
            Prices in USD
          </span>
          <p className="mt-8 text-lg font-semibold opacity-90">Install Workshop · On demand</p>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-3 font-extrabold leading-none">
            <span className="text-[clamp(3.5rem,6vw,5rem)] tracking-[-0.03em]">$97</span>
            <span className="text-xl font-bold">USD per business owner</span>
          </p>
          <p className="mt-5 text-lg leading-relaxed opacity-90">
            Bring one team member for free. Bonus live session seats are capped at 35 so the room
            stays interactive.
          </p>
          <a
            href={CALENDLY_URL}
            className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
          >
            Talk to us before you start
          </a>
          <p className="mt-4 text-center text-sm opacity-80">
            ✓ 7-day no-questions refund · Start today
          </p>
        </div>

        <div className="rounded-[28px] border border-border bg-background p-9">
          <p className="text-lg font-bold text-foreground">What you get</p>
          <ul className="mt-5 space-y-3">
            {INCLUDED.map((i) => (
              <li key={i} className="flex gap-3 leading-relaxed text-foreground">
                <span aria-hidden="true" className="text-brand">
                  ✓
                </span>
                {i}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-lg font-bold text-foreground">Bonuses included</p>
          <ul className="mt-5 space-y-3">
            {BONUSES.map((b) => (
              <li
                key={b.title}
                className="flex justify-between gap-4 leading-relaxed text-foreground"
              >
                <span>{b.title}</span>
                <span className="shrink-0 text-muted-foreground line-through decoration-1">
                  {b.value}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 border-t border-border pt-6">
            <p className="font-bold text-foreground">What happens after you book</p>
            <ol className="mt-4 list-decimal space-y-2 pl-6 text-muted-foreground">
              {AFTER_BOOKING.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ol>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Not ready to install yet?{" "}
            <a
              href={`${SITE_ORIGIN}/ai-audit`}
              className="font-semibold text-foreground underline underline-offset-4"
            >
              Get your AI maturity score in 5 minutes
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>FAQ</p>
      <h2 className={`${H2} mt-4`}>Frequently asked questions.</h2>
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
  );
}

export function FinalCta() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24">
      <div className="rounded-[32px] bg-ink px-8 py-16 text-primary-foreground md:px-16">
        <h2 className="max-w-2xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
          Three hours from when you start, your first AI employee is trained and on the job.
        </h2>
        <p className="mt-5 max-w-xl text-lg opacity-80">
          You already have what this needs: a business that works and years of judgement. Your AI
          just hasn't been given any of it yet.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <a
            href={BUY_ANCHOR}
            className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
          >
            Start the install now · $97 USD
          </a>
          <a href={CALENDLY_URL} className="font-semibold underline underline-offset-4">
            Book a call first
          </a>
        </div>
        <p className="mt-10 text-sm opacity-70">
          P.S. You don't need to wait for the 14th. The full install unlocks the moment you book.
        </p>
      </div>
    </section>
  );
}

export function WorkshopStickyBar() {
  return (
    <div className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-4 rounded-full bg-ink px-5 py-3 text-sm text-primary-foreground shadow-xl">
      <span className="font-medium">$97 USD · 7-day refund</span>
      <a
        href={BUY_ANCHOR}
        className="rounded-full bg-brand px-4 py-1.5 font-semibold text-brand-foreground"
      >
        Start now
      </a>
    </div>
  );
}
