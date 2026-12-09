import { PAIN_POINTS } from "@/lib/workshop-content";
import { EYEBROW, H2, SECTION } from "./styles";

export function PainPoints() {
  return (
    <section className={SECTION}>
      <p className={EYEBROW}>Where do you start?</p>
      <h2 className={`${H2} mt-4 max-w-3xl`}>You know AI could do more for your business.</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PAIN_POINTS.map((p) => (
          <div
            key={p}
            className="rounded-[24px] border border-border bg-card p-7 text-lg leading-relaxed text-foreground taffy-lift"
          >
            <span className="font-serif text-3xl italic text-muted-foreground">"</span>
            <p className="mt-1">{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
