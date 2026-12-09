const DELIVERED = [
  {
    title: "Ecommerce advertising",
    body: "AI-driven copywriting, creative operations, and account management for campaigns that recorded $2.9 million in conversion value.",
  },
  {
    title: "Subscription launch",
    body: "A launch system that generated more than $22,000 in revenue on $4,000 in ad spend.",
  },
  {
    title: "Community operations",
    body: "Backend operations and member support for a marketing education community of 3,000+.",
  },
  {
    title: "Workforce development",
    body: "Campaign management and a custom tracking app that brought in 3,000+ registrations and reported participation to funders.",
  },
];

const TONE = ["bg-mint", "bg-peach", "bg-lilac", "bg-card border border-border"];

export function ProofSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-24">
      <span className="pill-label flex w-fit">What our AI processes delivered</span>
      <h2 className="mt-4 max-w-3xl text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
        The systems we built and the results they{" "}
        <span className="font-serif font-normal italic text-sky">delivered.</span>
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        These are the AI processes and systems we set up for clients — and what they produced once
        they were running.
      </p>

      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {DELIVERED.map((c, i) => (
          <li key={c.title} className={`taffy-lift rounded-3xl p-8 ${TONE[i % TONE.length]}`}>
            <h3 className="text-xl font-bold text-foreground">{c.title}</h3>
            <p className="mt-3 leading-relaxed text-foreground/75">{c.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
