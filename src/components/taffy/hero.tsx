import { CtaLink } from "./cta";
import { Float, Reveal, WordReveal } from "./motion";
import { Stars } from "./section-heading";
import { IMG } from "@/lib/taffy-content";

const fan = [
  {
    src: IMG.reelBramble,
    handle: "@bramblecoffee",
    meta: "18.6M views",
    chip: "Live",
    rotate: -12,
    offset: -300,
    z: 1,
    edge: true,
    delay: 0.5,
  },
  {
    src: IMG.reelHalcyon,
    handle: "@halcyonskin",
    meta: "41M views",
    chip: "▶ 2.1M",
    rotate: -6,
    offset: -150,
    z: 2,
    edge: false,
    delay: 0.35,
  },
  {
    src: IMG.reelForma,
    handle: "@formafitness",
    meta: "62M views",
    chip: "Live",
    rotate: 0,
    offset: 0,
    z: 3,
    edge: false,
    delay: 0.2,
  },
  {
    src: IMG.reelJuniper,
    handle: "@juniperandco",
    meta: "3.1M views",
    chip: "▶ 980K",
    rotate: 6,
    offset: 150,
    z: 2,
    edge: false,
    delay: 0.35,
  },
  {
    src: IMG.reelVela,
    handle: "@velastudio",
    meta: "864K views",
    chip: "▶ 1.2M",
    rotate: 12,
    offset: 300,
    z: 1,
    edge: true,
    delay: 0.5,
  },
];

const reactions = ["👍", "❤️", "😂", "🥰", "😮"];

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pt-14 md:px-8 md:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Float
          className="absolute -left-24 top-16 h-96 w-96 rounded-full bg-mint/70 blur-3xl"
          amplitude={28}
          duration={9}
        />
        <Float
          className="absolute -right-24 top-40 h-96 w-96 rounded-full bg-peach/70 blur-3xl"
          amplitude={24}
          duration={11}
          delay={1}
        />
        <Float
          className="absolute bottom-40 left-1/3 h-80 w-80 rounded-full bg-lilac/60 blur-3xl"
          amplitude={20}
          duration={10}
          delay={2}
        />
        <Float
          className="absolute right-10 top-0 h-72 w-72 rounded-full bg-sky/70 blur-3xl"
          amplitude={22}
          duration={12}
          delay={0.5}
        />
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[34%] select-none whitespace-nowrap text-center font-display text-[clamp(120px,22vw,320px)] font-semibold leading-none tracking-[-0.04em] text-foreground/5"
      >
        Social growth
      </p>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center">
        <Reveal>
          <p className="rounded-full border border-border bg-card/80 px-4 py-2 text-sm text-muted-foreground backdrop-blur">
            TikTok · Instagram · YouTube · LinkedIn
          </p>
        </Reveal>

        <h1 className="mt-8 font-display text-[clamp(2.75rem,7.5vw,6rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-foreground">
          <WordReveal text="Social media growth" delay={0.2} />
          <br />
          <WordReveal text="that gets you" delay={0.6} />{" "}
          <em className="font-serif font-normal italic tracking-[-0.02em]">
            <WordReveal text="seen" delay={1} />
          </em>
        </h1>

        <Reveal delay={0.9} className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
          <Stars />
          <span>4.9 from 120+ brands</span>
        </Reveal>

        <Reveal delay={1} className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          <p>
            Taffy is a social media growth agency. We plan, film and post short-form content and
            creator ads, then report on every view, follower and sale.
          </p>
        </Reveal>

        <Reveal delay={1.1} className="mt-8">
          <CtaLink to="/book">Book a free strategy call</CtaLink>
        </Reveal>

        <div className="relative mt-16 h-[340px] w-full md:h-[480px]">
          {fan.map((card) => (
            <div
              key={card.handle}
              className={card.edge ? "absolute bottom-0 hidden md:block" : "absolute bottom-0"}
              style={{
                left: `calc(50% + ${card.offset}px)`,
                transform: "translateX(-50%)",
                zIndex: card.z,
              }}
            >
              <Reveal delay={card.delay} y={60}>
                <Float rotate={card.rotate} amplitude={6} duration={5 + card.z}>
                  <div
                    className="relative aspect-[9/16] w-40 overflow-hidden rounded-[1.75rem] border border-border bg-card md:w-52"
                    style={{ boxShadow: "var(--shadow-card)" }}
                  >
                    <img
                      src={card.src}
                      alt={`Reel by ${card.handle}`}
                      width={450}
                      height={800}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium text-foreground">
                      {card.chip}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-foreground/80 to-transparent p-3 pt-10 text-left">
                      <p className="text-sm font-semibold text-background">{card.handle}</p>
                      <p className="text-xs text-background/80">{card.meta}</p>
                    </div>
                  </div>
                </Float>
              </Reveal>
            </div>
          ))}

          <Float
            className="absolute right-[6%] top-[8%] hidden items-center gap-1 rounded-full border border-border bg-card px-4 py-2 shadow-sm lg:flex"
            rotate={5}
            amplitude={6}
            duration={5}
            delay={0.4}
          >
            {reactions.map((emoji) => (
              <span key={emoji} className="text-base">
                {emoji}
              </span>
            ))}
            <span className="ml-2 text-sm font-semibold text-foreground">+12.4K</span>
          </Float>

          <Float
            className="absolute left-[8%] top-[18%] hidden rounded-full border border-border bg-card px-4 py-2 shadow-sm lg:block"
            rotate={-6}
            amplitude={7}
            duration={6}
            delay={0.8}
          >
            <span className="text-sm font-medium text-foreground">▶ 2.1M views · Sep 3</span>
          </Float>
        </div>
      </div>
    </section>
  );
}
