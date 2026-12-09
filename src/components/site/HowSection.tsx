import { Reveal } from "./Reveal";
import { MondayComparison } from "./MondayComparison";

const STEPS = [
  {
    n: 1,
    title: "Show us what finished looks like.",
    body: "“I need a page I can send after a sales call” gives us a clear place to start. We agree on what the buyer should see, what they should do next, and what you need delivered.",
  },
  {
    n: 2,
    title: "Put your offer and our frameworks to work.",
    body: "We use your product details, examples, and customer questions to guide the work. A reusable AI skill can turn a product demo into promo scripts. A marketing automation can send the right message when someone buys.",
  },
  {
    n: 3,
    title: "Run it with your team or have us manage it.",
    body: "We test the setup with a real use case. Your team gets the finished project and a walkthrough, or your AI Operations Manager takes over production, review, and ongoing updates.",
  },
];

const PASTEL = ["bg-mint", "bg-peach", "bg-lilac"];

export function HowSection() {
  return (
    <section id="how" className="mx-auto max-w-[1200px] px-6 py-24">
      <Reveal>
        <span className="pill-label mb-6 flex w-fit">How it works</span>
      </Reveal>
      <Reveal delay={80}>
        <MondayComparison />
      </Reveal>

      <Reveal delay={120}>
        <h3 className="mt-20 text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
          Start with the job. Build the AI setup around it.
        </h3>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal
            key={s.n}
            delay={160 + i * 90}
            className={`taffy-lift rounded-3xl p-7 ${PASTEL[i % 3]}`}
          >
            <span className="taffy-cta flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold">
              {s.n}
            </span>
            <h4 className="mt-6 text-xl font-bold text-foreground">{s.title}</h4>
            <p className="mt-2 leading-relaxed text-foreground/75">{s.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
