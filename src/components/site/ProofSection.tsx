const CASES = [
  {
    title: "Ecommerce advertising",
    body: "Supported copywriting, creative operations, and account management for campaigns that recorded $2.9 million in conversion value.",
  },
  {
    title: "Subscription launch",
    body: "Helped launch a subscription offer that generated more than $22,000 in revenue on $4,000 in ad spend.",
  },
  {
    title: "Community operations",
    body: "Managed backend operations and member support for a marketing education community of 3,000+.",
  },
];

export function ProofSection() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          See the work behind the results
        </p>
        <h2 className="mt-4 max-w-3xl text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
          More than 3,000 people registered. The organization could also show who participated.
        </h2>

        <div className="mt-12 rounded-[28px] bg-background p-8 md:p-12">
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            On a workforce development campaign, our role covered project and ad account management.
            The team generated more than 3,000 registrations and built a custom app with tracking
            the organization could use to report participation to its board and funders.
          </p>
        </div>

        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {CASES.map((c) => (
            <li key={c.title} className="rounded-3xl bg-background p-8">
              <h3 className="text-xl font-bold text-foreground">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
