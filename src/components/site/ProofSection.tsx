import { useState } from "react";
import { IMG, SITE_ORIGIN } from "@/lib/site-content";

const CHIPS = [
  "Matt Knight",
  "Alex Ryan Coulson",
  "George Zenon",
  "Jonathan Herps",
  "Justin Meadows",
  "Andrew F.",
  "Steve G.",
];

const VIDEOS = [
  { name: "Taki Moore", role: "Million Dollar Coach", img: IMG.taki },
  { name: "Ari Meisel", role: "Less Doing", img: IMG.ari },
  { name: "Howard Kingston", role: "Escape Velocity", img: IMG.howard },
  { name: "Gianluca Malacrino", role: "The Contractor Consultants", img: IMG.gianluca },
  { name: "Brody Lee", role: "Beyond Impact", img: IMG.brody },
];

export function ProofSection() {
  const [active, setActive] = useState("Alex Ryan Coulson");

  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-foreground">
          What owners say once it&apos;s running.
        </h2>

        <div className="mt-12 rounded-[28px] bg-background p-8 md:p-12">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-primary-foreground">
              Owners running their own AI
            </span>
            <span className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground">
              Owners who hand the work to us
            </span>
          </div>
          <blockquote className="mt-10 text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-snug tracking-[-0.02em] text-foreground">
            &ldquo;I made it responsible for the ads. It took responsibility for it. Some days
            we&apos;re getting 25 leads.&rdquo;
          </blockquote>
          <div className="mt-8 flex items-center gap-4">
            <img
              src={IMG.alex}
              alt="Alex Ryan Coulson"
              loading="lazy"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-foreground">Alex Ryan Coulson</p>
              <p className="text-sm text-muted-foreground">
                Amazon business coach, on his AI media buyer
              </p>
            </div>
          </div>
          <div
            className="mt-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Choose a client story"
          >
            {CHIPS.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={active === name}
                onClick={() => setActive(name)}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  active === name
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <h3 className="mt-20 text-2xl font-bold tracking-tight text-foreground">
          Watch owners tell it.
        </h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {VIDEOS.map((v) => (
            <a
              key={v.name}
              href={`${SITE_ORIGIN}/customers`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <img
                src={v.img}
                alt={v.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-primary-foreground">
                <p className="font-bold">{v.name}</p>
                <p className="text-sm opacity-85">{v.role}</p>
              </div>
            </a>
          ))}
        </div>
        <a
          href={`${SITE_ORIGIN}/customers`}
          className="mt-8 inline-block font-semibold text-foreground underline underline-offset-4"
        >
          See all the client stories
        </a>
      </div>
    </section>
  );
}
