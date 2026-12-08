import { CALENDLY_URL, IMG } from "@/lib/site-content";
import { Scribble } from "./Scribble";

const AVATARS = [
  { src: IMG.david, alt: "David Jenyns" },
  { src: IMG.hana, alt: "Hana D'Amico" },
  { src: IMG.nick, alt: "Nick Fitzpatrick" },
  { src: IMG.domonique, alt: "Domonique Bertolucci" },
  { src: IMG.francesca, alt: "Francesca Kober Sauls" },
  { src: IMG.jonathan, alt: "Jonathan Herps" },
  { src: IMG.matt, alt: "Matt Knight" },
];

const BRIEF = [
  "Yesterday's video edited into 4 clips",
  "This week's posts scheduled",
  "Ads checked, best one given more budget",
  "Newsletter written in your voice",
  "Last week's leads followed up",
];

const TRUSTED = [
  "Harv Eker",
  "Jairek Robbins",
  "David Jenyns",
  "Ari Meisel",
  "Howard Kingston",
  "Taki Moore",
];

export function HeroSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 md:pt-10">
      <div className="grid items-center gap-12 md:grid-cols-[1.05fr_1fr]">
        <div>
          <h1 className="text-[clamp(2.9rem,6.4vw,5.6rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-foreground">
            Get the work{" "}
            <span className="relative inline-block">
              done
              <Scribble variant="circle" />
            </span>{" "}
            without doing it{" "}
            <span className="relative inline-block">
              yourself.
              <Scribble />
            </span>
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            We set up AI to do your marketing, sales and admin work. Learn to run it with our help,
            or have a person on our team run it for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#ways"
              className="rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              See the two ways to work with us
            </a>
            <a
              href="#how"
              className="rounded-full border border-border px-6 py-3.5 text-[15px] font-semibold text-foreground transition-colors hover:bg-muted"
            >
              How it works
            </a>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-2">
              {AVATARS.map((a) => (
                <img
                  key={a.alt}
                  src={a.src}
                  alt={a.alt}
                  loading="lazy"
                  className="h-9 w-9 rounded-full border-2 border-background object-cover"
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">1,000+ owners</span> since 2014 · 4.5
              on Trustpilot
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[28px] bg-cream">
            <img
              src={IMG.carl}
              alt="Carl Taylor, founder of Automation Agency"
              className="aspect-[4/5] w-full object-cover"
            />
            <span className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1 text-sm font-semibold text-foreground">
              Carl Taylor, founder
            </span>
          </div>
          <div className="absolute -bottom-6 -left-4 w-[72%] rounded-2xl border border-border bg-background p-5 shadow-xl md:-left-10">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-bold text-foreground">Done before you sat down</h2>
              <span className="text-xs text-muted-foreground">Example</span>
            </div>
            <ul className="space-y-2.5">
              {BRIEF.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13px] leading-snug text-foreground"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success text-[10px] font-bold text-primary-foreground">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-24 border-y border-border py-5">
        <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm text-muted-foreground">
          {TRUSTED.map((name) => (
            <li key={name}>
              Trusted by <span className="font-semibold text-foreground">{name}</span>
            </li>
          ))}
        </ul>
      </div>
      <span className="sr-only">
        <a href={CALENDLY_URL}>Book a call</a>
      </span>
    </section>
  );
}
