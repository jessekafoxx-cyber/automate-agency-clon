import { Scribble } from "@/components/site/Scribble";
import { IMG } from "@/lib/site-content";
import { BUY_ANCHOR, GLANCE } from "@/lib/workshop-content";
import { BUTTON, CARD, EYEBROW, H2, SECTION } from "./styles";

export function LiveTimes() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-[24px] border border-border bg-background p-7">
        <p className="text-sm font-semibold text-muted-foreground">
          Bonus live session · Australia / New Zealand
        </p>
        <p className="mt-2 text-2xl font-bold text-foreground">Thursday 14 January</p>
        <p className="mt-2 text-muted-foreground">8am Sydney · 5am Perth · 10am Auckland</p>
      </div>
      <div className="rounded-[24px] border border-border bg-background p-7">
        <p className="text-sm font-semibold text-muted-foreground">Americas</p>
        <p className="mt-2 text-2xl font-bold text-foreground">Wednesday 13 January</p>
        <p className="mt-2 text-muted-foreground">1pm Los Angeles · 3pm Chicago · 4pm New York</p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-20 pt-6 md:pt-10">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className={EYEBROW}>On-demand AI workshop for business owners</p>
          <h1 className="mt-5 text-[clamp(2.7rem,5.6vw,4.8rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground">
            Hire your first (or next){" "}
            <span className="relative inline-block">
              AI employee
              <Scribble variant="circle" />
            </span>{" "}
            in 3 hours.
          </h1>
          <p className="mt-5 text-xl font-semibold text-muted-foreground">
            For work you'd otherwise hire someone to do.
          </p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            AI already helps you. It just isn't helping all the way. Together we move it from
            assistant to team member, ready to do real jobs in your business. Start the install the
            moment you book, and by the end its first job runs every morning without you asking.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={BUY_ANCHOR} className={BUTTON}>
              Start the install now · $97 USD
            </a>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            No technical skills needed · I walk you through every step · 7-day refund
          </p>
        </div>

        <figure className="overflow-hidden rounded-[28px]">
          <img
            src={IMG.carl}
            alt="Carl Taylor, founder of Automation Agency"
            loading="lazy"
            className="aspect-[3/4] w-full object-cover"
          />
        </figure>
      </div>
    </section>
  );
}

export function BonusStrip() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-8">
      <div className="rounded-[28px] bg-cream p-8 md:p-12">
        <p className={EYEBROW}>Bonus with every ticket</p>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-foreground">
          A seat at a live session, the next one or any after it. Come and finish your install with
          me, and bring your questions.
        </p>
        <div className="mt-8">
          <LiveTimes />
        </div>
      </div>
    </section>
  );
}

export function Glance() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>In 3 hours</p>
      <h2 className={`${H2} mt-4`}>Train it. Connect it. Put it to work.</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {GLANCE.map((s, i) => (
          <div key={s.title} className={CARD}>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-foreground">
              {i + 1}
            </span>
            <h3 className="mt-6 text-xl font-bold text-foreground">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
