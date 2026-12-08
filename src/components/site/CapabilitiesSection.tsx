const CAPABILITIES = [
  { title: "Content and video", body: "Record once. It's edited, captioned and posted." },
  { title: "Paid ads", body: "Meta and Google ads built, watched and adjusted." },
  { title: "Website and SEO", body: "Pages built, and found on Google and in ChatGPT." },
  { title: "Email and funnels", body: "Newsletters, follow-ups and landing pages." },
  { title: "Design", body: "Graphics, PDFs and slide decks in your brand." },
  { title: "YouTube and LinkedIn", body: "Titles, thumbnails and posting, handled." },
  { title: "Sales follow-up", body: "New leads answered and chased on time." },
  { title: "Back-office jobs", body: "The processes you'd hire a VA for, set up to run." },
];

export function CapabilitiesSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-24">
      <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
        What your AI employees take on.
      </h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        The work we did by hand for 12 years. Now AI does it, with a person making sure it&apos;s
        right.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CAPABILITIES.map((c) => (
          <div key={c.title} className="rounded-2xl border border-border bg-background p-6">
            <h3 className="font-bold text-foreground">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
