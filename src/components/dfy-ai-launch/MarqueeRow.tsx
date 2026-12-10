export function MarqueeRow({ items }: { items: string[] }) {
  const mask = "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)";
  return (
    <div
      className="m-marquee-wrap overflow-hidden"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <div className="m-marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-16 pr-16" aria-hidden={k === 1}>
            {items.map((p, i) => (
              <span
                key={`${k}-${i}`}
                className="whitespace-nowrap text-2xl font-bold tracking-[-0.03em] text-[#0b0b0b]/35"
              >
                {p}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function RoleMarquee({ items }: { items: { title: string; img: string }[] }) {
  const mask = "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)";
  return (
    <div
      className="m-marquee-wrap overflow-hidden"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <div className="m-marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 gap-4 pr-4" aria-hidden={k === 1}>
            {items.map((r, i) => (
              <div
                key={`${k}-${i}`}
                className="m-white-card flex w-64 shrink-0 items-center gap-3 p-3 pr-5"
              >
                <img
                  src={r.img}
                  alt=""
                  loading="lazy"
                  className="h-12 w-12 rounded-xl object-cover"
                />
                <span className="text-sm font-semibold">{r.title}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
