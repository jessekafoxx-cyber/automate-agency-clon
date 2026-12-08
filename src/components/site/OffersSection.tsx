import { useState } from "react";
import { CALENDLY_URL, SITE_ORIGIN } from "@/lib/site-content";
import { WaysHeading } from "./HowSection";

type Currency = "usd" | "aud";

const PRICES = {
  lab: {
    price: { usd: "From $250 USD a week", aud: "From $375 AUD a week" },
    note: {
      usd: "$335 a week for the first six weeks. Cancel anytime.",
      aud: "$500 a week for the first six weeks. Plus GST. Cancel anytime.",
    },
  },
  bm: {
    price: { usd: "$577 USD a week", aud: "$865 AUD a week" },
    note: {
      usd: "Billed monthly at $2,500 USD.",
      aud: "Billed monthly at $3,750 AUD, plus GST.",
    },
  },
};

export function OffersSection() {
  const [currency, setCurrency] = useState<Currency>("usd");

  return (
    <section id="ways" className="mx-auto max-w-[1200px] scroll-mt-8 px-6 py-24">
      <WaysHeading />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="flex flex-col rounded-[28px] bg-brand p-9 text-brand-foreground">
          <span className="w-fit rounded-full bg-background/20 px-3.5 py-1.5 text-xs font-semibold">
            Our pick for most owners
          </span>
          <p className="mt-8 text-sm font-semibold uppercase tracking-wider opacity-90">
            We teach you to run it
          </p>
          <h3 className="mt-2 text-[clamp(2.5rem,4vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
            Automation Lab
          </h3>
          <p className="mt-6 leading-relaxed opacity-95">
            We set up your own AI team with you, inside your business. You learn to drive the car.
            You don&apos;t have to become the mechanic.
          </p>
          <p className="mt-5 leading-relaxed opacity-95">
            <span className="font-bold">Right for you if</span> you want to own your setup and
            you&apos;re happy to learn with an expert beside you.
          </p>
          <div className="mt-auto pt-10">
            <p className="text-2xl font-bold">{PRICES.lab.price[currency]}</p>
            <p className="mt-1 text-sm opacity-90">{PRICES.lab.note[currency]}</p>
            <a
              href={`${SITE_ORIGIN}/automation-lab`}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              See the Automation Lab
            </a>
          </div>
        </div>

        <div className="flex flex-col rounded-[28px] bg-ink p-9 text-primary-foreground">
          <span className="w-fit rounded-full bg-background/15 px-3.5 py-1.5 text-xs font-semibold">
            Done for you
          </span>
          <p className="mt-8 text-sm font-semibold uppercase tracking-wider opacity-80">
            We run it for you
          </p>
          <h3 className="mt-2 text-[clamp(2.5rem,4vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">
            Business Manager
          </h3>
          <p className="mt-6 leading-relaxed opacity-90">
            You get one person on our team. Tell them what you need done. They use our AI tools to
            do it fast, and they make sure it&apos;s right.
          </p>
          <p className="mt-5 leading-relaxed opacity-90">
            <span className="font-bold">Right for you if</span> you want it done without learning
            anything new, and one person to call.
          </p>
          <div className="mt-auto pt-10">
            <p className="text-2xl font-bold">{PRICES.bm.price[currency]}</p>
            <p className="mt-1 text-sm opacity-80">{PRICES.bm.note[currency]}</p>
            <a
              href={`${SITE_ORIGIN}/business-manager`}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              See the Business Manager
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
        <span>Prices shown in</span>
        <div
          role="group"
          aria-label="Currency"
          className="inline-flex rounded-full border border-border p-1"
        >
          {(["usd", "aud"] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={currency === c}
              onClick={() => setCurrency(c)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase transition-colors ${
                currency === c ? "bg-ink text-primary-foreground" : "text-foreground hover:bg-muted"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <span>We pick it from where you are. Change it any time.</span>
      </div>

      <span className="sr-only">
        <a href={CALENDLY_URL}>Book a call</a>
      </span>
    </section>
  );
}
