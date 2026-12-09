import { IMG } from "@/lib/site-content";
import { BUY_ANCHOR, STEPS } from "@/lib/workshop-content";
import { CARD, EYEBROW, H2, SECTION } from "./styles";

export function Hero() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-20 pt-6 md:pt-10">
      <div className="grid items-center gap-12 md:grid-cols-[1.05fr_1fr]">
        <div>
          <span className="pill-label taffy-rise mb-8 flex w-fit">The AI Operations Workshop</span>
          <h1
            className="taffy-rise text-[clamp(2.5rem,5.2vw,4.4rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-foreground"
            style={{ animationDelay: "80ms" }}
          >
            Find out what to{" "}
            <span className="font-serif font-normal italic text-sky">productize</span>, what to{" "}
            <span className="font-serif font-normal italic text-sky">automate</span>, and what to{" "}
            <span className="font-serif font-normal italic text-sky">hand off to Claude</span>.
          </h1>
          <p
            className="taffy-rise mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "160ms" }}
          >
            In this hands-on workshop, we'll help you map out a service you can sell repeatedly,
            identify where AI can take over the work, and hire Claude for its first job inside your
            business.
          </p>
          <div className="taffy-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
            <a href={BUY_ANCHOR} className="taffy-cta px-7 py-3.5 text-[15px] font-semibold">
              Save your seat →
            </a>
            <a href="#how" className="taffy-secondary px-7 py-3.5 text-[15px]">
              See how the workshop works
            </a>
          </div>
          <p
            className="taffy-rise mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground"
            style={{ animationDelay: "320ms" }}
          >
            Bring a business idea, an existing offer, or a service you already deliver. Leave with a
            plan for how to sell it, deliver it, and put AI to work behind it.
          </p>
        </div>

        <div className="relative">
          <div
            className="taffy-rise relative overflow-hidden rounded-[28px] bg-mint"
            style={{ animationDelay: "200ms" }}
          >
            <img
              src={IMG.workshopMeeting}
              alt="AI Operations Workshop collaborative planning session"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-center"
            />
            <span className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1 text-sm font-semibold text-foreground shadow-xs">
              AI Operations Workshop
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section id="how" className={`${SECTION} scroll-mt-24`}>
      <p className={EYEBROW}>Bring one offer</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>We'll work through it together.</h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        There are probably parts of your business you could package, charge for, or hand off to AI
        today. We'll help you identify which ones are worth starting with.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {STEPS.map((s) => (
          <div key={s.title} className={`${CARD} taffy-lift`}>
            <h3 className="text-xl font-bold text-foreground">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
