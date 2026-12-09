import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";
import {
  AFTER_BOOKING,
  BONUSES,
  BUY_ANCHOR,
  FAQS,
  FIT_NO,
  FIT_YES,
  INCLUDED,
  TOOLS,
} from "@/lib/workshop-content";
import { EYEBROW, H2, SECTION } from "./styles";

export function Fit() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>Right for you?</p>
      <h2 className={`${H2} mt-4`}>Is this workshop right for you?</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] border-2 border-foreground p-9">
          <h3 className="text-2xl font-bold text-foreground">Join the workshop if…</h3>
          <ul className="mt-6 space-y-4">
            {FIT_YES.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-foreground">
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-success"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col rounded-[28px] bg-cream p-9">
          <h3 className="text-2xl font-bold text-foreground">Choose an AI Work Sprint if…</h3>
          <ul className="mt-6 space-y-4">
            {FIT_NO.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-foreground">
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-muted-foreground"
                />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <a href="/ai-work-sprints" className="taffy-cta px-6 py-3 text-sm font-semibold">
              Explore AI Work Sprints →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24">
      <div className="rounded-[32px] bg-ink px-8 py-16 text-primary-foreground md:px-16">
        <h2 className="max-w-3xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold leading-tight tracking-[-0.03em]">
          Come with an idea or an existing business. Leave knowing what you're selling, how you'll
          deliver it, and with{" "}
          <span className="font-serif font-normal italic">Claude already working</span> on your
          first task.
        </h2>
      </div>
    </section>
  );
}

export function Tools() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>Tools you use</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>Build on the tools you already use.</h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        We'll show you how Claude can work alongside the software you use to manage your business
        and where additional automation makes sense.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        {TOOLS.map((t) => (
          <span key={t} className="pill-label">
            {t}
          </span>
        ))}
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="register" className={`${SECTION} scroll-mt-24`}>
      <p className={EYEBROW}>Your seat</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>
        Know what to build before you spend money building it.
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Map out your offer, identify the work AI can handle, and get your first AI employee on the
        job. Three hours, on demand, whenever suits you.
      </p>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col rounded-[28px] bg-ink p-9 text-primary-foreground">
          <span className="w-fit rounded-full bg-background/15 px-3.5 py-1.5 text-xs font-semibold">
            Prices in USD
          </span>
          <p className="mt-8 text-lg font-semibold opacity-90">
            AI Operations Workshop · On demand
          </p>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-3 font-extrabold leading-none">
            <span className="text-[clamp(3.5rem,6vw,5rem)] tracking-[-0.03em]">$97</span>
            <span className="text-xl font-bold">USD per business owner</span>
          </p>
          <p className="mt-5 text-lg leading-relaxed opacity-90">
            Bring one team member for free. Live session seats are capped at 35 so the room stays
            interactive.
          </p>
          <a
            href={BUY_ANCHOR}
            className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
          >
            Save your seat for the AI Operations Workshop →
          </a>
          <p className="mt-4 text-center text-sm opacity-80">
            ✓ 7-day no-questions refund · Start today
          </p>
        </div>

        <div className="rounded-[28px] border border-border bg-card p-9">
          <p className="text-lg font-bold text-foreground">What you get</p>
          <ul className="mt-5 space-y-3">
            {INCLUDED.map((i) => (
              <li key={i} className="flex gap-3 leading-relaxed text-foreground">
                <span aria-hidden="true" className="text-success">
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
            Not ready to start yet?{" "}
            <a
              href={`${SITE_ORIGIN}/ai-operations-manager`}
              className="font-semibold text-foreground underline underline-offset-4"
            >
              Explore the AI Operations Manager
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
      <h2 className={`${H2} mt-4`}>Common questions.</h2>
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
        <h2 className="max-w-2xl text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
          Know what to build before you spend money building it.
        </h2>
        <p className="mt-5 max-w-xl text-lg opacity-80">
          Map out your offer, identify the work AI can handle, and get your first AI employee on the
          job.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <a
            href={BUY_ANCHOR}
            className="rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
          >
            Save your seat for the AI Operations Workshop →
          </a>
          <a href={CALENDLY_URL} className="font-semibold underline underline-offset-4">
            Book a call first
          </a>
        </div>
      </div>
    </section>
  );
}

export function WorkshopStickyBar() {
  return (
    <div className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-4 rounded-full bg-ink px-5 py-3 text-sm text-primary-foreground shadow-xl">
      <span className="font-medium">AI Operations Workshop · $97 USD</span>
      <a
        href={BUY_ANCHOR}
        className="rounded-full bg-brand px-4 py-1.5 font-semibold text-brand-foreground"
      >
        Save your seat
      </a>
    </div>
  );
}
