import { Scribble } from "./Scribble";

const TABLE = [
  {
    monday:
      "“I need to explain what I’m selling.” Your service is outlined in your notes, or your product is finished but has no sales page.",
    friday:
      "A page you can send to a buyer. Prospects can see what your agency delivers and book a call. Product buyers can see what’s included and go straight to checkout.",
  },
  {
    monday:
      "“I need to get this in front of people.” You have a few prospects in mind or an audience waiting to hear about the launch.",
    friday:
      "A campaign ready to send. Your agency has a pitch and follow-up for its first prospects. Your product has a launch email and promotional content built around the offer.",
  },
  {
    monday:
      "“I need to know what happens when someone says yes.” Booking, payment, and next steps still need connecting.",
    friday:
      "A tested handoff. A new client gets their intake form and kickoff details. A product buyer gets their confirmation and delivery instructions.",
  },
];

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

export function HowSection() {
  return (
    <section id="how" className="mx-auto max-w-[1200px] px-6 py-24">
      <h2 className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
        Pick a launch date on Monday.{" "}
        <span className="relative inline-block">
          See what can be ready by Friday.
          <Scribble />
        </span>
      </h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        For a solo agency, the goal might be making your first pitch. For a new product, it might be
        taking your first order. Here’s how the same Monday-to-Friday sprint can work for either
        launch.
      </p>

      <div className="mt-12 overflow-hidden rounded-[28px] border border-border">
        <div className="grid bg-muted text-sm font-bold text-foreground md:grid-cols-2">
          <p className="px-6 py-4">Monday · What’s on your list</p>
          <p className="px-6 py-4">Friday · What’s ready to use</p>
        </div>
        {TABLE.map((row) => (
          <div key={row.monday} className="grid border-t border-border md:grid-cols-2">
            <p className="px-6 py-6 leading-relaxed text-muted-foreground">{row.monday}</p>
            <p className="border-t border-border px-6 py-6 leading-relaxed text-foreground md:border-l md:border-t-0">
              {row.friday}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-12 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        You choose the finish line before the Sprint starts. That might be one of these jobs or a
        launch that brings several together.
      </p>

      <h3 className="mt-16 text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
        Start with the job. Build the AI setup around it.
      </h3>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {STEPS.map((s) => (
          <div key={s.n} className="rounded-3xl border border-border bg-background p-7">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-foreground">
              {s.n}
            </span>
            <h4 className="mt-6 text-xl font-bold text-foreground">{s.title}</h4>
            <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
