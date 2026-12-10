import { Check, Gift, X } from "lucide-react";
import { Reveal } from "@/components/dfy-ai-launch/Reveal";
import { BONUSES, FOR_YOU, IMG, NOT_FOR_YOU, PLANS } from "@/lib/dfy-ai-launch-content";

export function DfyPricing() {
  return (
    <>
      <section id="pricing" className="px-5 pb-24 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="m-eyebrow mb-4">Our pricing</p>
            <h2 className="m-h2">
              Choose Your Path to <span className="m-accent-text">AI Mastery</span>
            </h2>
          </Reveal>

          <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
            {PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <div
                  className={`relative h-full rounded-[2rem] border p-8 ${p.popular ? "border-[#ff6a00]/50 bg-white shadow-[0_30px_60px_-30px_rgba(255,106,0,0.45)]" : "m-white-card"}`}
                >
                  {p.popular && (
                    <span className="absolute right-6 top-6 rounded-full bg-[#ff6a00] px-3 py-1 text-xs font-semibold text-white">
                      Most popular
                    </span>
                  )}
                  <p className="text-lg font-semibold">{p.name}</p>
                  <p className="mt-3 text-5xl font-bold tracking-[-0.04em]">{p.price}</p>
                  <p className="mt-3 text-sm text-[#0b0b0b]/60">{p.desc}</p>
                  <p className="m-eyebrow mt-8">What&apos;s included</p>
                  <ul className="mt-4 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[15px] text-[#0b0b0b]/80">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#ff6a00]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href="#" className="m-btn mt-8 w-full">
                    {p.cta}
                  </a>
                  <p className="mt-3 text-center text-sm text-[#0b0b0b]/50">{p.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mx-auto mt-10 max-w-4xl">
            <div className="m-card p-8 text-center">
              <p className="text-lg font-semibold">Sign up before Friday and get $396 in bonuses</p>
              <div className="mt-6 grid gap-3 md:grid-cols-3">
                {BONUSES.map((b) => (
                  <div
                    key={b}
                    className="flex items-center justify-center gap-2 rounded-xl bg-white p-4 text-sm font-medium shadow-sm"
                  >
                    <Gift className="h-4 w-4 shrink-0 text-[#ff6a00]" />
                    {b}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-24 md:px-8">
        <Reveal className="mx-auto max-w-5xl">
          <img
            src={IMG.staff}
            alt="The Mindly team"
            loading="lazy"
            className="w-full rounded-[2rem] border border-[var(--m-border)] object-cover shadow-[0_40px_80px_-50px_rgba(0,0,0,0.4)]"
          />
        </Reveal>
      </section>

      <section className="px-5 pb-24 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="m-eyebrow mb-4">Is this for you?</p>
            <h2 className="m-h2">
              This Course Is a <span className="m-accent-text">Perfect Fit</span> If You&apos;re
              Ready to ...
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <Reveal>
              <div className="m-white-card h-full p-8">
                <p className="m-eyebrow text-[#ff6a00]">This is for you if:</p>
                <ul className="mt-6 space-y-4">
                  {FOR_YOU.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[15px] text-[#0b0b0b]/85">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#ff6a00]" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="m-card h-full p-8">
                <p className="m-eyebrow">This is not for you if:</p>
                <ul className="mt-6 space-y-4">
                  {NOT_FOR_YOU.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[15px] text-[#0b0b0b]/60">
                      <X className="mt-0.5 h-5 w-5 shrink-0 text-[#0b0b0b]/35" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
