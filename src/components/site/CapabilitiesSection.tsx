import { Scribble } from "./Scribble";

const ON_BUSINESS = [
  {
    title: "Web design and sales pages",
    body: "Give prospects a place to understand your offer, see your work, and book or buy.",
  },
  {
    title: "AI content creation",
    body: "Turn your expertise or product demo into short videos, spokesperson ads, and promotional emails.",
  },
  {
    title: "Product and service launches",
    body: "Get the page, creative, email, and checkout ready around one launch date.",
  },
  {
    title: "Creative testing",
    body: "Develop fresh angles from buyer questions and produce variations you can test.",
  },
];

const IN_BUSINESS = [
  {
    title: "Lead follow-up",
    body: "Respond to inquiries, check in on open quotes, and bring conversations back to your team when they need a person.",
  },
  {
    title: "Client onboarding",
    body: "Send access, collect intake details, and prepare a brief before the first appointment.",
  },
  {
    title: "Marketing automation",
    body: "Connect your forms, CRM, calendar, and email so the next step happens when a customer takes action.",
  },
  {
    title: "Campaign reporting",
    body: "See inquiries, bookings, and sales together so you know where people stop moving forward.",
  },
];

type Item = { title: string; body: string };

const COL_TONE = ["bg-mint", "bg-peach", "bg-lilac", "bg-card border border-border"];

function Column({ heading, items, offset }: { heading: string; items: Item[]; offset: number }) {
  return (
    <div>
      <h3 className="text-2xl font-bold text-foreground">{heading}</h3>
      <ul className="mt-8 space-y-4">
        {items.map((i, idx) => (
          <li
            key={i.title}
            className={`taffy-lift rounded-2xl p-6 ${COL_TONE[(idx + offset) % COL_TONE.length]}`}
          >
            <p className="font-bold text-foreground">{i.title}</p>
            <p className="mt-2 leading-relaxed text-foreground/75">{i.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CapabilitiesSection() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <span className="pill-label mb-6 flex w-fit">Where AI works</span>
        <h2 className="max-w-3xl text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
          Choose where AI works{" "}
          <span className="relative inline-block font-serif font-normal italic text-sky">
            on your business and in it.
            <Scribble />
          </span>
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          We bring frameworks, reusable AI skills, and AI Double Agents to the jobs that span both
          sides of a sale. You can start with the work that brings buyers in or the work that takes
          care of them afterward.
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Column heading="Work on the business" items={ON_BUSINESS} offset={0} />
          <Column heading="Work in the business" items={IN_BUSINESS} offset={2} />
        </div>
      </div>
    </section>
  );
}
